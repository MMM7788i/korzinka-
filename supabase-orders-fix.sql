alter table public.orders
  add column if not exists customer_name text;

alter table public.orders
  add column if not exists customer_id uuid references auth.users(id) on delete set null;

grant usage on schema public to anon, authenticated;

grant insert on table public.orders to anon, authenticated;
grant insert on table public.order_items to anon, authenticated;
grant select, update on table public.orders to authenticated;
grant select, update on table public.order_items to authenticated;

grant usage, select on sequence public.orders_id_seq to anon, authenticated;
grant usage, select on sequence public.order_items_id_seq to anon, authenticated;

drop policy if exists "Anyone can create orders" on public.orders;
create policy "Anyone can create orders"
on public.orders for insert
to anon, authenticated
with check (true);

drop policy if exists "Admin can delete orders" on public.orders;
create policy "Admin can delete orders"
on public.orders for delete
to authenticated
using (public.is_admin());

create or replace function public.delete_order(p_order_id bigint)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if not public.is_admin() then
    raise exception 'Faqat admin buyurtmani o‘chirishi mumkin';
  end if;

  delete from public.orders where id = p_order_id;
  return found;
end;
$$;

revoke all on function public.delete_order(bigint) from public;
grant execute on function public.delete_order(bigint) to authenticated;

create or replace function public.place_order(
  p_customer_name text,
  p_phone text,
  p_address text,
  p_note text,
  p_city text,
  p_total numeric,
  p_items jsonb
)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  created_order_id bigint;
begin
  if nullif(trim(p_customer_name), '') is null then
    raise exception 'Mijoz ismi kiritilmagan';
  end if;
  if nullif(trim(p_phone), '') is null then
    raise exception 'Telefon raqami kiritilmagan';
  end if;
  if nullif(trim(p_address), '') is null then
    raise exception 'Manzil kiritilmagan';
  end if;
  if p_total is null or p_total < 0 then
    raise exception 'Buyurtma summasi noto‘g‘ri';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Buyurtma mahsulotlari noto‘g‘ri';
  end if;
  if jsonb_array_length(p_items) = 0 then
    raise exception 'Buyurtmada mahsulot yo‘q';
  end if;
  if exists (
    select 1
    from jsonb_to_recordset(p_items) as item(
      product_name text,
      quantity integer,
      unit_price numeric
    )
    where nullif(trim(item.product_name), '') is null
      or item.quantity is null
      or item.quantity <= 0
      or item.unit_price is null
      or item.unit_price < 0
  ) then
    raise exception 'Buyurtma mahsulotlarining ma’lumoti noto‘g‘ri';
  end if;

  insert into public.orders (
    customer_id,
    customer_name,
    phone,
    address,
    note,
    city,
    total,
    status
  )
  values (
    auth.uid(),
    trim(p_customer_name),
    trim(p_phone),
    trim(p_address),
    nullif(trim(p_note), ''),
    nullif(trim(p_city), ''),
    p_total,
    'Yangi'
  )
  returning id into created_order_id;

  insert into public.order_items (
    order_id,
    product_name,
    quantity,
    unit_price
  )
  select
    created_order_id,
    item.product_name,
    item.quantity,
    item.unit_price
  from jsonb_to_recordset(p_items) as item(
    product_name text,
    quantity integer,
    unit_price numeric
  );

  return created_order_id;
end;
$$;

revoke all on function public.place_order(text, text, text, text, text, numeric, jsonb) from public;
grant execute on function public.place_order(text, text, text, text, text, numeric, jsonb) to anon, authenticated;

drop policy if exists "Anyone can create order items" on public.order_items;
create policy "Anyone can create order items"
on public.order_items for insert
to anon, authenticated
with check (true);

notify pgrst, 'reload schema';
