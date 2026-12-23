create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

do $$
declare
  admin_user auth.users%rowtype;
begin
  select *
  into admin_user
  from auth.users
  where lower(trim(email)) = lower('karzinkaadmin2@gmail.com')
  limit 1;

  if admin_user.id is null then
    raise exception 'Admin email topilmadi. Auth > Users dagi email manzilini tekshiring.';
  end if;

  insert into public.admin_users (user_id, email)
  values (admin_user.id, admin_user.email)
  on conflict (user_id) do update set email = excluded.email;
end;
$$;

notify pgrst, 'reload schema';
