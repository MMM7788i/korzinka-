const unsplash = (id, width = 600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const SUPABASE_URL = "https://eoccxzftppljdjcazefr.supabase.co";
const SUPABASE_KEY = "sb_publishable_t1FYlnSOZj55jWc3C1c4Og_z5_jSh0z";
const supabaseClient = window.supabase?.createClient(SUPABASE_URL, SUPABASE_KEY);

function getProductImage(name, categoryName) {
  const slugMap = {
    "ў":"o","қ":"q","ғ":"g","ҳ":"h","а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"e","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"h","ц":"ts","ч":"ch","ш":"sh","ъ":"","ы":"i","ь":"","э":"e","ю":"yu","я":"ya"
  };
  const normalizeCategoryName = value => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[‘’ʻ`´]/g, "'")
    .toLowerCase();
  let exactSlug = name.toLowerCase().normalize("NFKD");
  for (const [letter, replacement] of Object.entries(slugMap)) exactSlug = exactSlug.replaceAll(letter, replacement);
  exactSlug = exactSlug.replace(/[‘’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const exactFile = `assets/products/${exactSlug}.jpg`;
  const productText = normalizeCategoryName(name);
  if (/^shakar\b|^qand\b/.test(productText)) {
    if (/^qand\b/.test(productText)) return "assets/products/qand.svg";
    if (/5 kg/.test(productText)) return "assets/products/shakar-5-kg.jpg";
    return "assets/products/shakar-1-kg.jpg";
  }
  if (/^tuxum\b/.test(productText)) return "assets/egg.jpg";
  if (/^sariyog\b|^yog\b/.test(productText)) return "assets/products/sariyog-200-g.jpg";
  if (/^un\b/.test(productText)) return "assets/products/un-1-kg.svg";
  if (/razrexitel|xamir yordamchisi|pishiriq kukuni/.test(productText)) return "assets/products/razrexitel-10-g.svg";
  if (normalizeCategoryName(categoryName) === "uy va gigiyena") {
    const householdText = normalizeCategoryName(name);
    if (/kir yuvish|idish yuvish|kir-yuvish/.test(householdText)) return "assets/laundry_detergent.jpg";
    if (/shampun|soch konditsioneri|dezodorant|dus geli|krem|sovun/.test(householdText)) return "assets/shampoo.jpg";
    if (/tish pastasi|tish cho.tkasi|ogiz chayish/.test(householdText)) return "assets/products/tish-pastasi.jpg";
    if (/mebel|oyna|pol|vannaga|maishiy kimyo|uy tozalash|tozalovchi|hajmli sprey|xushbo|xidlatuvchi|xonani/.test(householdText)) return "assets/laundry_detergent.jpg";
    if (/qogoz|salfetka|gigiyena|tualet/.test(householdText)) return "assets/products/gigiyena-toplami.jpg";
    return "assets/laundry_detergent.jpg";
  }
  return exactFile;
  const rules = [
    [/choy|tea/, "assets/tea.jpg"],
    [/qahva|coffee|espresso|americano|latte|cappuccino|kofe|kakao/, "assets/coffee.jpg"],
    [/shakar|qand|sugar/, "assets/sugar.jpg"],
    [/tuz|salt/, "assets/salt.jpg"],
    [/murch|zira|kori|zanjabil|vanil|sarimsoq kukuni|pishiriq kukuni|zira moyi|ziravor|spices/, "assets/spices.jpg"],
    [/kungaboqar yog|zaytun yog|paxta yog|soya yog|olive oil|moy/, "assets/olive_oil.jpg"],
    [/mayonez|ketchup|tomat sous|chili|soya sous|sirke|pesto|salsa|barbekyu|ziravor|mustard|ajika|xren/, "assets/oil.jpg"],
    [/guruch devzira|guruch lazer|guruch ozoda|guruch 5|guruch premium|guruch/, "assets/rice.jpg"],
    [/spagetti|penne|fusilli|makaron/, "assets/pasta.jpg"],
    [/manna|grechka|perlovka|yorma|manna yormasi/, "assets/pasta.jpg"],
    [/noh.at|loviy|mung loviya|fasol|lentil|mosh/, "assets/peas.jpg"],
    [/shokolad|chocolate|konfet|karamel|zefir|nuga|halva|lokum|marmelad/, "assets/chocolate.jpg"],
    [/pechenye|oreo|tort|keks|pirojniy|prjanik|biskvit|wafli|kruassan/, "assets/bread.jpg"],
    [/chips|lays|cheetos|snek|kukuruz/, "assets/chips.jpg"],
    [/yong.oq|bodom|shakar konfeti|shirinlik|konfet/, "assets/snacks.jpg"],
    [/konserva tuna|konserva sardina|konserva losos|konserva baliq|tuna|sardina|losos/, "assets/canned_fish.jpg"],
    [/konserva kukuruz/, "assets/fruits.jpg"],
    [/konserva loviya|konserva yorma/, "assets/peas.jpg"],
    [/konserva guruch/, "assets/rice.jpg"],
    [/konserva sabzi|konserva pomidor|muzlatilgan sabzavot|muzlatilgan kartoshka/, "assets/vegetables.jpg"],
    [/muzlatilgan pizza|muzlatilgan somsa|muzlatilgan pirojki|muzlatilgan dumpling/, "assets/bread.jpg"],
    [/muzlatilgan tovuq|muzlatilgan parranda/, "assets/chicken.jpg"],
    [/muzlatilgan mol/, "assets/beef.jpg"],
    [/muzlatilgan qo.y/, "assets/lamb.jpg"],
    [/muzlatilgan olma|muzlatilgan meva|muzlatilgan qulupnay|muzlatilgan mango|muzlatilgan ananas/, "assets/fruits.jpg"],
    [/tuxum/, "assets/egg.jpg"],
    [/bolalar sut|bolalar qatiq|bolalar kefir|bolalar tvorog|bolalar yoghurt|bolalar yum/, "assets/baby.jpg"],
    [/bolalar pyuresi olma|bolalar sok olma/, "assets/apple.jpg"],
    [/bolalar pyuresi banan|bolalar sharbat/, "assets/banana.jpg"],
    [/bolalar pyuresi sabzi|bolalar sabzavotli/, "assets/vegetables.jpg"],
    [/bolalar pechenye|bolalar biskvit|bolalar non|bolalar makaron/, "assets/bread.jpg"],
    [/bolalar suv|bolalar suv to.plami/, "assets/water.jpg"],
    [/bolalar go.shtli|bolalar baliqli/, "assets/baby.jpg"],
    [/kir yuvish|suyuq kir|kukun|kapsulasi|detergent|laundry/, "assets/laundry_detergent.jpg"],
    [/idish yuvish|pol tozalash|oyna tozalash|mebel tozalash|maishiy kimyo|tozalash|hajmli sprey/, "assets/laundry_detergent.jpg"],
    [/shampun|soch konditsioneri|shampoo/, "assets/shampoo.jpg"],
    [/tish pastasi|tish cho.tkasi|og.iz chayish|tualet qog.oz|qog.oz sochiq|salfetka|gigiyena/, "assets/shampoo.jpg"],
    [/sovun|deodorant|duş geli|krema|xushbo|hidi|sprey|tozalovchi/, "assets/shampoo.jpg"],
    [/qahva|coffee|espresso|americano|latte|cappuccino|kofe/, "assets/coffee.jpg"],
    [/choy|tea/, "assets/tea.jpg"],
    [/kakao/, "assets/coffee.jpg"],
    [/asal|honey/, "assets/honey.jpg"],
    [/murch|zira|kori|zanjabil|vanil|sarimsoq kukuni|pishiriq kukuni|xamir yordamchisi|sirop|tort bezagi/, "assets/oil.jpg"],
    [/sharbati|sok|sharbat|kompot|juice/, "assets/juice.jpg"],
    [/cola|pepsi|fanta|sprite|coca|ichimlik|limonad|mojito|energiya|red bull/, "assets/coca_cola.jpg"],
    [/suv|borjomi|mineral|bottled water/, "assets/bottled_water.jpg"],
    [/qahva|coffee|espresso|americano|latte|cappuccino|kofe/, "assets/coffee.jpg"],
    [/choy|tea/, "assets/tea.jpg"],
    [/pomidor|tomato/, "assets/tomato.jpg"],
    [/gulkaram|cauliflower/, "assets/cauliflower.jpg"],
    [/greypfrut|grapefruit/, "assets/orange.jpg"],
    [/mol go.shti|mol biftek|mol antrikot|mol kotlet|mol ribay|mol jigar|mol suyak|mol shurva|beef/, "assets/beef.jpg"],
    [/qo.y go.shti|qo.y biftek|qo.y kabob|qo.y jigar|qo.y qovurdoq|qo.y shashlik|lamb/, "assets/lamb.jpg"],
    [/tovuq|kurka|chicken|parranda|juno/, "assets/chicken.jpg"],
    [/tuxum|egg/, "assets/egg.jpg"],
    [/banan/, "assets/banana.jpg"],
    [/olma|apple/, "assets/apple.jpg"],
    [/nok|pear/, "assets/pear.jpg"],
    [/apelsin|orange/, "assets/orange.jpg"],
    [/mandarin/, "assets/mandarin.jpg"],
    [/limon|lemon/, "assets/lemon.jpg"],
    [/uzum|grapes/, "assets/grapes.jpg"],
    [/anor|pomegranate/, "assets/pomegranate.jpg"],
    [/mango/, "assets/mango.jpg"],
    [/kivi|kiwi/, "assets/kiwi.jpg"],
    [/qulupnay|strawberry/, "assets/strawberry.jpg"],
    [/malina|raspberry/, "assets/raspberry.jpg"],
    [/gilos|cherry/, "assets/cherry.jpg"],
    [/shaftoli|peach/, "assets/peach.jpg"],
    [/olcha/, "assets/cherry.jpg"],
    [/o.rik|apricot/, "assets/apricot.jpg"],
    [/nektarin|plum/, "assets/plum.jpg"],
    [/qovun|melon/, "assets/melon.jpg"],
    [/tarvuz|watermelon/, "assets/watermelon.jpg"],
    [/ananas|pineapple/, "assets/pineapple.jpg"],
    [/xurmo/, "assets/fruits.jpg"],
    [/kartoshka|potato/, "assets/potato.jpg"],
    [/sabzi|carrot/, "assets/carrot.jpg"],
    [/piyoz|onion/, "assets/onion.jpg"],
    [/qalampir|bell pepper/, "assets/bell_pepper.jpg"],
    [/bodring|cucumber/, "assets/cucumber.jpg"],
    [/baqlajon|eggplant/, "assets/eggplant.jpg"],
    [/qovoq|pumpkin/, "assets/pumpkin.jpg"],
    [/karam|cabbage/, "assets/cabbage.jpg"],
    [/pomidor|tomato/, "assets/tomato.jpg"],
    [/sarimsoq|garlic/, "assets/garlic.jpg"],
    [/brokoli/, "assets/broccoli.jpg"],
    [/gulkaram|cauliflower/, "assets/cauliflower.jpg"],
    [/fasol|green beans/, "assets/green_beans.jpg"],
    [/nohat|pe as|peas/, "assets/peas.jpg"],
    [/lavlagi|sholg.om|turp|rukola|petrushka|kashnich|ukrop|zukini|gulkaram/, "assets/vegetables.jpg"],
    [/sut|sutli|milk/, "assets/milk.jpg"],
    [/qatiq|yogurt|yoghurt|kefir|ryajenka/, "assets/yogurt.jpg"],
    [/pishloq|sulug.uni|cheddar|mozzarella|haluomi|cheese/, "assets/cheese.jpg"],
    [/tvorog/, "assets/cheese.jpg"],
    [/qaymoq|smetana|sariyog/, "assets/milk.jpg"],
    [/non|lavash|patir|tandir|tushdi|bread/, "assets/bread.jpg"],
    [/keks|tort|pechenye|prjanik|biskvit|pirojniy|wafli/, "assets/bread.jpg"],
    [/cola|pepsi|fanta|sprite|coca|ichimlik|limonad|mojito|energiya|red bull/, "assets/coca_cola.jpg"],
    [/sharbati|sok|sharbat|kompot|juice/, "assets/juice.jpg"],
    [/suv|borjomi|mineral|bottled water/, "assets/bottled_water.jpg"],
    [/qahva|coffee|espresso|americano|latte|cappuccino|kofe/, "assets/coffee.jpg"],
    [/choy|tea/, "assets/tea.jpg"],
    [/balik|losos|tuna|sardina|konserva/, "assets/canned_fish.jpg"],
    [/kungaboqar|zaytun|paxta|soya yog|olive oil|yog'i|yog‘i/i, "assets/olive_oil.jpg"],
    [/mayonez|ketchup|tomat sous|chili|soya sous|sirke|pesto|salsa|barbekyu|ziravor|mustard|ajika|xren/, "assets/oil.jpg"],
    [/guruch|rice/, "assets/rice.jpg"],
    [/makaron|spagetti|penne|fusilli|pasta/, "assets/pasta.jpg"],
    [/shokolad|chocolate|konfet|karamel|zefir|nuga|halva|lokum|marmelad/, "assets/chocolate.jpg"],
    [/chips|snek|cheetos|lays|kukuruz/, "assets/chips.jpg"],
    [/yong.oq|bodom|quruq yong.oq/, "assets/snacks.jpg"],
    [/bolalar|baby/, "assets/baby_food.jpg"],
    [/kir yuvish|kukun|detergent|laundry/, "assets/laundry_detergent.jpg"],
    [/shampun|shampoo|soch|krema|deodorant|sovun|gigiyena|maishiy kimyo|tozalash|salfetka|tish/, "assets/shampoo.jpg"],
    [/asal|honey/, "assets/honey.jpg"],
    [/muzlatilgan|pizza|somsa|piroji|dumpling/, "assets/can.jpg"],
  ];
  for (const [pattern, file] of rules) {
    if (pattern.test(text)) return file;
  }
  return "assets/fruits.jpg";
}

const categoryDefinitions = [
  { name: "Mol go‘shti", image: "photo-1607623814075-c6c9eeb0d5c1", names: ["Mol go‘shti toza", "Mol go‘shti biftek", "Mol go‘shti qovurdoq", "Mol go‘shti gulrux", "Mol go‘shti eskalope", "Mol go‘shti to‘g‘rasi", "Mol go‘shti bo‘laklari", "Mol go‘shti qiymasi", "Mol go‘shti kotlet", "Mol go‘shti kaska", "Mol go‘shti yumshoq", "Mol go‘shti ribay", "Mol go‘shti antrikot", "Mol go‘shti tomahawk", "Mol go‘shti hashi", "Mol go‘shti jigar", "Mol go‘shti shurpa", "Mol go‘shti to‘yimli", "Mol go‘shti mexmon", "Mol go‘shti ziravorli", "Mol go‘shti grafin", "Mol go‘shti sirloyn", "Mol go‘shti premium", "Mol go‘shti ovqatga", "Mol go‘shti suyaksiz", "Mol go‘shti yosh", "Mol go‘shti siyali", "Mol go‘shti to‘g‘ralgan", "Mol go‘shti bo‘lak", "Mol go‘shti urug‘i", "Mol go‘shti tanasi", "Mol go‘shti kuygan", "Mol go‘shti muzlatilgan", "Mol go‘shti yangi", "Mol go‘shti qaymoqli", "Mol go‘shti premium bo‘lak", "Mol go‘shti ajoyib", "Mol go‘shti tanlangan", "Mol go‘shti sut", "Mol go‘shti elita"] },
  { name: "Banan", image: "photo-1603833665858-e61d17a86224", names: ["Banan Cavendish", "Banan shirin", "Banan mini", "Banan sariq", "Banan ekvador", "Banan Kolumbiya", "Banan Markaziy", "Banan premium", "Banan issiq", "Banan tozalashtirilgan", "Banan katta", "Banan mazali", "Banan sifatli", "Banan mevasi", "Banan o‘simi", "Banan dessert", "Banan kundalik", "Banan og‘ir", "Banan o‘rta", "Banan yangi", "Banan kichik", "Banan yirik", "Banan import", "Banan to‘plami", "Banan tezpishar", "Banan tayyor", "Banan Vitamin", "Banan tabiiy", "Banan bexatar", "Banan eksport", "Banan bog‘", "Banan sariq ol", "Banan shokalad", "Banan qadoqli", "Banan oila", "Banan shirin meva", "Banan kesilgan", "Banan to‘liq", "Banan jazira", "Banan maxsus"] },
  { name: "Pomidor", image: "photo-1546094096-0df4bcaaa812", names: ["Pomidor qizil", "Pomidor sariq", "Pomidor Cherry", "Pomidor Baku", "Pomidor urug‘li", "Pomidor muzlatmasi", "Pomidor toza", "Pomidor mahalliy", "Pomidor import", "Pomidor doira", "Pomidor katta", "Pomidor shirin", "Pomidor zabarjad", "Pomidor maydalangan", "Pomidor tabiiy", "Pomidor etiladi", "Pomidor bazor", "Pomidor navli", "Pomidor qadoqli", "Pomidor yashil", "Pomidor olma", "Pomidor premium", "Pomidor o‘rta", "Pomidor rangli", "Pomidor yangi", "Pomidor anor", "Pomidor terilgan", "Pomidor konserv", "Pomidor mayin", "Pomidor erkin", "Pomidor sho‘rlangan", "Pomidor sousga", "Pomidor salat", "Pomidor bolalar", "Pomidor og‘ir", "Pomidor mini", "Pomidor tanlangan", "Pomidor qadoq", "Pomidor kilogram", "Pomidor maxsus"] },
  { name: "Tovuq go‘shti", image: "photo-1604503468506-a8da13d82791", names: ["Tovuq soni", "Tovuq koʻkragi", "Tovuq qanoti", "Tovuq butun", "Tovuq filesi", "Tovuq kotleti", "Tovuq qiymasi", "Tovuq shaxmat", "Tovuq taomga", "Tovuq premium", "Tovuq yangi", "Tovuq muzlatilgan", "Tovuq bo‘lak", "Tovuq jigar", "Tovuq oshga", "Tovuq suyaksiz", "Tovuq toza", "Tovuq maydalangan", "Tovuq bolalar", "Tovuq shish", "Tovuq mazali", "Tovuq Tbilisi", "Tovuq go‘shtli", "Tovuq tanlangan", "Tovuq qadoqli", "Tovuq sobiq", "Tovuq parcha", "Tovuq qovurdoq", "Tovuq grill", "Tovuq venger", "Tovuq ferma", "Tovuq xon", "Tovuq qizil", "Tovuq oq", "Tovuq uy", "Tovuq barbekyu", "Tovuq nozik", "Tovuq katta", "Tovuq oila", "Tovuq elita"] },
  { name: "Kungaboqar yog‘i", image: "photo-1474979266404-7eaacbcd87c5", names: ["Kungaboqar yog‘i 1 l", "Kungaboqar yog‘i 5 l", "Kungaboqar yog‘i 2 l", "Kungaboqar yog‘i rafinirovka", "Kungaboqar yog‘i toza", "Kungaboqar yog‘i oddiy", "Kungaboqar yog‘i organik", "Kungaboqar yog‘i premium", "Kungaboqar yog‘i oila", "Kungaboqar yog‘i yengil", "Kungaboqar yog‘i sovg‘a", "Kungaboqar yog‘i qadoq", "Kungaboqar yog‘i kundalik", "Kungaboqar yog‘i yangi", "Kungaboqar yog‘i qizdirilgan", "Kungaboqar yog‘i gold", "Kungaboqar yog‘i 900 ml", "Kungaboqar yog‘i 700 ml", "Kungaboqar yog‘i 500 ml", "Kungaboqar yog‘i mini", "Kungaboqar yog‘i idish", "Kungaboqar yog‘i yengil shisha", "Kungaboqar yog‘i azotli", "Kungaboqar yog‘i Vitaminli", "Kungaboqar yog‘i to‘g‘ri", "Kungaboqar yog‘i vegetarian", "Kungaboqar yog‘i premium oilaviy", "Kungaboqar yog‘i nozik", "Kungaboqar yog‘i qo‘shilgan", "Kungaboqar yog‘i tayyor", "Kungaboqar yog‘i tanlangan", "Kungaboqar yog‘i bolalar", "Kungaboqar yog‘i oshga", "Kungaboqar yog‘i qovurga", "Kungaboqar yog‘i shirin", "Kungaboqar yog‘i sariq", "Kungaboqar yog‘i tabiiy", "Kungaboqar yog‘i import", "Kungaboqar yog‘i mahalliy", "Kungaboqar yog‘i maxsus"] },
  { name: "Ichimliklar", image: "photo-1544145945-f90425340c7e", names: ["Coca-Cola 1.5 l", "Pepsi 1.5 l", "Fanta 1 l", "Sprite 1 l", "Flash apelsin", "Suv Borjomi", "Suv 1.5 l", "Gazlangan suv", "Mineral suv", "Kola 2 l", "Choy ichimlik", "Kofe ichimlik", "Limonad", "Moxito", "Qizil sok", "Olma sok", "Apelsin sok", "Ananas sok", "Olcha kompot", "Uzum sharbat", "Nonalcohol", "Energiya ichimlik", "Cola zero", "Pepsi max", "Gazli limon", "Gazli apelsin", "Yashil choy", "Suv 6 l", "Muzli cola", "Meva ichimlik", "Sutli ichimlik", "Qahva latte", "Qahva americano", "Kakao ichimlik", "Apelsin sochi", "Ichimliklar oila", "Ichimlik premium", "Ichimlik tabiiy", "Ichimlik shirin", "Ichimlik maxsus"] },
  { name: "Olma", image: "photo-1560806887-1e4cd0b6cbd6", names: ["Olma Semerenko", "Olma Goldev", "Olma Qizil", "Olma Sariq", "Olma Yuqori", "Olma Shirin", "Olma Kashin", "Olma toza", "Olma import", "Olma mahalliy", "Olma o‘rta", "Olma katta", "Olma mini", "Olma premium", "Olma yangi", "Olma bog‘", "Olma qadoqli", "Olma rangli", "Olma tabiiy", "Olma vitaminli", "Olma chipi", "Olma mevali", "Olma qattiq", "Olma yumshoq", "Olma Fresh", "Olma to‘liq", "Olma bolalar", "Olma shirin rang", "Olma sovuq", "Olma qandli", "Olma export", "Olma oila", "Olma kesilgan", "Olma sinov", "Olma tanlangan", "Olma kichik", "Olma qizil-yashil", "Olma kilogram", "Olma qutisi", "Olma maxsus"] },
  { name: "Bolalar ozuqasi", image: "photo-1574484284002-952d92456975", names: ["Luqma bolalar 1", "Pyuresi olma", "Pyuresi sabzi", "Pyuresi banan", "Pyuresi guruch", "Bolalar sut", "Bolalar non", "Bolalar pechenye", "Bolalar yog‘urt", "Bolalar saryog‘", "Bolalar kechasi", "Bolalar kichik", "Bolalar qadoqli", "Bolalar yemasi", "Bolalar vitamin", "Bolalar ovqat", "Bolalar ertaligi", "Bolalar ziravor", "Bolalar sho‘rva", "Bolalar sharbat", "Bolalar shirinlik", "Bolalar tabiiy", "Bolalar premium", "Bolalar bosqich", "Bolalar mevali", "Bolalar sabzavotli", "Bolalar quruq", "Bolalar suv", "Bolalar sertifikat", "Bolalar donasi", "Bolalar idishi", "Bolalar rangli", "Bolalar shifokori", "Bolalar go‘shti", "Bolalar baliq", "Bolalar makaron", "Bolalar taomi", "Bolalar paket", "Bolalar maxsus", "Bolalar oila"] },
  { name: "Tuxum", image: "photo-1506976785307-8732e854ad03", names: ["Tuxum 10 dona", "Tuxum 30 dona", "Tuxum 15 dona", "Tuxum 20 dona", "Tuxum Ferma", "Tuxum tovuq", "Tuxum katta", "Tuxum o‘rta", "Tuxum mini", "Tuxum yangi", "Tuxum premium", "Tuxum qadoqli", "Tuxum ekologik", "Tuxum oq", "Tuxum jigarrang", "Tuxum vitaminli", "Tuxum daladan", "Tuxum oila", "Tuxum bolalar", "Tuxum tayyor", "Tuxum mahsuloti", "Tuxum olma", "Tuxum mahal", "Tuxum so‘ngi", "Tuxum tanlangan", "Tuxum saralangan", "Tuxum quti", "Tuxum yumshoq", "Tuxum buyuk", "Tuxum toza", "Tuxum sog‘lom", "Tuxum tabiiy", "Tuxum import", "Tuxum mahalliy", "Tuxum kabut", "Tuxum 6 dona", "Tuxum 12 dona", "Tuxum qushlar", "Tuxum miqdor", "Tuxum maxsus"] },
  { name: "Qo‘y go‘shti", image: "photo-1529692236671-f1f6cf9683ba", names: ["Qo‘y go‘shti soni", "Qo‘y go‘shti kabob", "Qo‘y go‘shti biftek", "Qo‘y go‘shti qiymasi", "Qo‘y go‘shti jigar", "Qo‘y go‘shti orqa", "Qo‘y go‘shti oldi", "Qo‘y go‘shti bo‘lak", "Qo‘y go‘shti premium", "Qo‘y go‘shti yangi", "Qo‘y go‘shti muzlatilgan", "Qo‘y go‘shti ferma", "Qo‘y go‘shti oshga", "Qo‘y go‘shti shish", "Qo‘y go‘shti qovurdoq", "Qo‘y go‘shti tanlangan", "Qo‘y go‘shti toza", "Qo‘y go‘shti suyaksiz", "Qo‘y go‘shti yog‘li", "Qo‘y go‘shti quruq", "Qo‘y go‘shti oila", "Qo‘y go‘shti grill", "Qo‘y go‘shti barbekyu", "Qo‘y go‘shti grill uchun", "Qo‘y go‘shti palovga", "Qo‘y go‘shti shurvaga", "Qo‘y go‘shti qadoqli", "Qo‘y go‘shti kichik", "Qo‘y go‘shti katta", "Qo‘y go‘shti navli", "Qo‘y go‘shti kuzgi", "Qo‘y go‘shti mahalliy", "Qo‘y go‘shti import", "Qo‘y go‘shti to‘g‘ralgan", "Qo‘y go‘shti ziravorli", "Qo‘y go‘shti sovg‘a", "Qo‘y go‘shti elita", "Qo‘y go‘shti maxsus", "Qo‘y go‘shti premium bo‘lak", "Qo‘y go‘shti yangi mahsulot"] },
  { name: "Sabzavotlar", image: "photo-1540420773420-3366772f4999", names: ["Kartoshka", "Sabzi", "Piyoz", "Qalampir", "Bodring", "Baqlajon", "Qovoq", "Limon", "Sarimsoq", "Karam", "Luk", "Qizil lavlagi", "Turp", "Sholg‘om", "Rukola", "Kashnich", "Ukrop", "Petrushka", "Brokoli", "Guli karam", "Yashil piyoz", "Zukini", "Sho‘rva sabzi", "Salat sabzi", "Ko‘katlar", "Fasol", "Qovoq bolalar", "Bodring salat", "Kartoshka yangi", "Kartoshka qadoqli", "Sabzi qadoqli", "Piyoz qadoqli", "Sarimsoq boshli", "Karam oq", "Karam qizil", "Qalampir qizil", "Qalampir yashil", "Bodring mini", "Sabzavotlar to‘plami", "Sabzavotlar maxsus"] },
  { name: "Sut mahsulotlari", image: "photo-1550583724-b94d5d7e07a6", names: ["Sut 1 l", "Sut 2 l", "Sut yarim yog‘li", "Sut yog‘li", "Sut organik", "Sut premium", "Yogurt sut", "Yogurt mevali", "Yogurt olma", "Yogurt qulupnay", "Tvorog 200 g", "Tvorog 400 g", "Tvorog yog‘li", "Qatiq 1 l", "Qatiq 500 ml", "Qaymoq 300 g", "Qaymoq 500 g", "Pishloq qattiq", "Pishloq yumshoq", "Pishloq sulug‘uni", "Pishloq mozzarella", "Pishloq cheddar", "Sariyog‘ 180 g", "Sariyog‘ 400 g", "Kefir 1 l", "Kefir 500 ml", "Riajenka 300 g", "Smetana 15%", "Smetana 20%", "Krem 33%", "Sutli desert", "Sutli shakarlama", "Sutli kokteyl", "Sutli bolalar", "Sut qadoqli", "Sut yangi", "Sut tabiiy", "Sut donali", "Sut premium oilaviy", "Sut maxsus"] }
];

const categoryCorrections = [
  { name: "Go‘sht va parranda", names: ["Mol go‘shti biftek","Mol go‘shti antrikot","Mol go‘shti qiymasi","Mol go‘shti kotleti","Mol go‘shti ribay","Mol go‘shti jigar","Mol go‘shti suyakli","Mol go‘shti shurva uchun","Qo‘y go‘shti soni","Qo‘y go‘shti kabob","Qo‘y go‘shti jigar","Qo‘y go‘shti suyakli","Qo‘y go‘shti tizligi","Qo‘y go‘shti palov uchun","Qo‘y go‘shti qovurdoq","Qo‘y go‘shti shashlik","Tovuq butun","Tovuq soni","Tovuq ko‘kragi","Tovuq qanoti","Tovuq filesi","Tovuq kotleti","Tovuq jigar","Tovuq parcha","Tovuq shashlik","Tovuq qiymasi","Tovuq muzlatilgan","Juno go‘shti","Tovuq sosiskasi","Mol go‘shti sosiskasi","Mol go‘shti kolbasa","Tovuq kolbasa","Kurka go‘shti","Qo‘y go‘shti premium","Mol go‘shti premium","Tovuq yarim tayyor","Mol go‘shti yarim tayyor","Go‘sht aralash qadoq","Mol go‘shti qadoqli","Tovuq qadoqli"] },
  { name: "Meva va rezavorlar", names: ["Olma Golden","Olma Semerenko","Olma qizil","Olma Green","Nok","Banan Cavendish","Banan mini","Apelsin","Mandarin","Limon","Greypfrut","Uzum qizil","Uzum yashil","Xurmo","Anor","Ananas","Mango","Kivi","Qulupnay","Malina","Qoraqay","Gilos","Olcha","Nektarin","Shaftioli","O‘rik","Shaftoli","Qovun","Tarvuz","Meva to‘plami","Meva salat","Olma 1 kg","Apelsin 1 kg","Nok 1 kg","Uzum 1 kg","Qulupnay 250 g","Malina 250 g","Muzlatilgan meva","Mango import","Muzlatilgan qulupnay"] },
  { name: "Sabzavotlar", names: ["Kartoshka","Sabzi","Piyoz oq","Piyoz qizil","Qalampir shirin","Qalampir achchiq","Bodring","Bodring mini","Pomidor","Pomidor Cherry","Baqlajon","Qovoq","Zukini","Karam oq","Karam qizil","Gulkaram","Brokoli","Sarimsoq","Turp","Sholg‘om","Lavlagi","Fasol yashil","Nohat yashil","Bamya","Rukola","Petrushka","Kashnich","Ukrop","Yashil piyoz","Zira yashil","Zukini qadoqli","Sabzavotlar to‘plami","Salat to‘plami","Muzlatilgan sabzi","Muzlatilgan noxat","Kartoshka 5 kg","Piyoz 5 kg","Sabzi 1 kg","Pomidor 1 kg","Qalampir 1 kg"] },
  { name: "Sut mahsulotlari", names: ["Sut 1 l","Sut 2 l","Sut organik","Sut yog‘li","Sut yarim yog‘li","Kefir 1 l","Ryajenka 1 l","Qatiq 1 kg","Qatiq 500 g","Smetana 20%","Smetana 15%","Tvorog 200 g","Tvorog 400 g","Pishloq sulug‘uni","Pishloq mozzarella","Pishloq cheddar","Pishloq haluomi","Qaymoq 20%","Qaymoq 33%","Sariyog‘ 180 g","Sariyog‘ 400 g","Yogurt olma","Yogurt qulupnay","Yogurt banan","Yogurt ochiq","Granola","Jo‘xori yormasi","Jo‘xori plastinkalari","Muzli jo‘xori","Sutli kokteyl","Non oq","Non qora","Lavash","Tandir non","Patir","Tushdi non","Mayiz","Yong‘oq","Bodom","Marmelad"] },
  { name: "Ichimliklar", names: ["Coca-Cola 1.5 l","Coca-Cola 2 l","Coca-Cola zero","Pepsi 1.5 l","Pepsi zero","Fanta 1 l","Sprite 1 l","Gazlangan suv 1.5 l","Mineral suv 1.5 l","Borjomi 0.5 l","Olma sharbati","Anor sharbati","Apelsin sharbati","Qizil sok","Limonad","Energiya ichimi","Red Bull","Zaytun choyi","Yashil choy","Qora choy","Qahva espresso","Qahva latte","Qahva americano","Qahva cappuccino","Kompot olcha","Kompot apelsin","Kakao ichimi","Mineral suv 0.5 l","Gazlangan limon","Energiya ichimi mango","Suv 5 l","Suv 1 l","Suv 0.5 l","Limonli suv","Mojito ichimlik","Ichimlik mango","Ichimlik ananas","Sutli kokteyl","Ichimliklar oila","Ichimlik premium"] },
  { name: "Yog‘, sous va ziravorlar", names: ["Kungaboqar yog‘i 1 l","Kungaboqar yog‘i 5 l","Kungaboqar yog‘i 2 l","Zaytun yog‘i 500 ml","Zaytun yog‘i 1 l","Paxta yog‘i 1 l","Soya yog‘i 1 l","Mayonez 300 g","Mayonez 500 g","Mayonez yengil","Ketchup 400 g","Ketchup 1 kg","Tomat sousi","Chili sous","Soya sousi","Sirke 9%","Sirke 6%","Xren","Ajika","Mustard","Smetana sous","Makaron sousi","Pesto sous","Salsa sous","Barbekyu sous","Zira moyi","Zaytun moyi","Limon sous","Salat sousi","Zira","Murch qora","Murch qizil","Kori","Zanjabil","Vanil","Sarimsoq kukuni","Pishiriq kukuni","Xamir yordamchisi","Xushbo‘ylovchi ziravor","Ziravorlar to‘plami"] },
  { name: "Guruch va makaron", names: ["Guruch Devzira 1 kg","Guruch Lazer 1 kg","Guruch 5 kg","Guruch ozoda","Guruch premium","Manna yormasi","Grechka","Perlovka","Nohat 1 kg","Lobiya 1 kg","Mung loviya","Fasol oq","Fasol qizil","Makaron 400 g","Spagetti","Penne","Fusilli","Makaron qutisi","Makaron 900 g","Laktoza yormasi","Guruch pudrasi","Kunjut","Zira","Mosh","Lentil","Arpa","Soya","Kuskus","Qizil guruch","Sariq guruch","Yorma bolalar","Yorma premium","Yorma oilaviy","Yorma import","Makaron bolalar","Makaron premium","Makaron oilaviy","Makaron aralash","Guruch aralash","Guruch maxsus"] },
  { name: "Shirinliklar va sneklar", names: ["Shokolad Alpen Gold","Shokolad Nuts","Shokolad Milka","Shokolad dark","Shokolad oq","Pechenye Oreo","Pechenye shokoladli","Wafli","Konfet Korona","Konfet Rot Front","Konfet Istanbul","Karamel","Zefir","Marmelad","Nuga","Halva","Lokum","Tort shokoladli","Tort ananas","Keks","Pirojniy","Prjanik","Chips Lays","Chips Cheetos","Kukuruz qovurilgan","Yong‘oq qadoq","Bodom qadoq","Shakar konfeti","Kruassan","Snek paprika","Snek oilaviy","Snek bolalar","Shirinliklar to‘plami","Shokolad qadoqli","Konfet qadoqli","Tort butun","Biskvit","Prjanik medoviy","Snek maxsus","Konfet premium"] },
  { name: "Konserva va muzlatilgan", names: ["Tuxum 10 dona","Tuxum 30 dona","Tuxum ferma","Tuxum ekologik","Konserva tuna","Konserva sardina","Konserva losos","Konserva kukuruz","Konserva loviya","Konserva guruch","Konserva sabzi","Konserva pomidor","Muzlatilgan pizza","Muzlatilgan ko‘kat","Muzlatilgan baliq","Muzlatilgan tovuq","Muzlatilgan mol","Muzlatilgan qo‘y","Muzlatilgan sabzavotlar","Muzlatilgan meva","Muzlatilgan kartoshka","Muzlatilgan dumpling","Muzlatilgan somsa","Muzlatilgan pirojki","Muzlatilgan olma","Muzlatilgan qulupnay","Muzlatilgan mango","Muzlatilgan ananas","Muzlatilgan taom","Muzlatilgan desert","Muzlatilgan non","Konserva baliq","Konserva go‘sht","Konserva yorma","Konserva meva","Konserva bolalar","Konserva premium","Konserva oilaviy","Konserva vegetarian","Konserva maxsus"] },
  { name: "Bolalar mahsulotlari", names: ["Bolalar sut 1","Bolalar sut 2","Bolalar pyuresi olma","Bolalar pyuresi banan","Bolalar pyuresi sabzi","Bolalar pyuresi no‘xat","Bolalar pyuresi guruch","Bolalar yoghurt","Bolalar kefir","Bolalar pechenye","Bolalar biskvit","Bolalar bo‘tqa bug‘doy","Bolalar bo‘tqa guruch","Bolalar bo‘tqa suli","Bolalar makaron","Bolalar suv","Bolalar sharbat","Bolalar sok olma","Bolalar sok apelsin","Bolalar tvorog","Bolalar kefir","Bolalar qatiq","Bolalar chips","Bolalar shirinlik","Bolalar non","Bolalar vitamin","Bolalar go‘shtli taom","Bolalar baliqli taom","Bolalar sabzavotli taom","Bolalar mevali to‘plam","Bolalar ovqat to‘plami","Bolalar suv to‘plami","Bolalar sovun","Bolalar krema","Bolalar namlakni","Bolalar premium","Bolalar tabiiy","Bolalar qadoqli","Bolalar oilaviy","Bolalar maxsus"] },
  { name: "Uy va gigiyena", names: ["Kir yuvish kukuni","Suyuq kir yuvish vositasi","Idish yuvish vositasi","Sovun xushbo‘y","Suyuq sovun","Shampun","Shampun bolalar","Soch konditsioneri","Tish pastasi","Tish cho‘tkasi","Og‘iz chayish","Dezodorant","Duş geli","Krem qo‘l uchun","Krem yuz uchun","Vannaga mo‘ljallangan","Xidlatuvchi vosita","Mebel tozalash","Oyna tozalash","Tualet qog‘ozi","Salfetka","Qog‘oz sochiq","Pol tozalash","Uy sovuni","Kir yuvish kapsulasi","Xonani hidi","Tozalovchi qog‘oz","Hajmli sprey","Changyutgich paket","Xushbo‘ylovchi vosita","Uy tozalash premium","Uy tozalash oilaviy","Uy tozalash ekologik","Uy tozalash xushbo‘y","Uy tozalash antiallergen","Uy tozalash kuchli","Uy tozalash shaffof","Uy tozalash maxsus","Maishiy kimyo","Gigiyena to‘plami"] },
  { name: "Choy, qahva va quruq ovqat", names: ["Choy qora 100 g","Choy yashil 100 g","Choy o‘rikli","Choy limonli","Choy damlamali","Choy premium","Choy qadoq","Qahva espresso","Qahva turk","Qahva instant","Qahva 3 in 1","Kakao 100 g","Kofe cappuccino","Shakar 1 kg","Shakar 5 kg","Qand","Tuxum 10 dona","Sariyog‘ 200 g","Un 1 kg","Razrexitel 10 g","Tuz 1 kg","Murch qora","Murch qizil","Zira","Kori","Zanjabil","Vanil","Sarimsoq kukuni","Pishiriq kukuni","Xamir yordamchisi","Qulupnay sirop","Banan sirop","Vanil sirop","Shakar sirop","Asal 500 g","Asal 1 kg","Marmelad","Konditer qadoq","Keks xamir","Tort bezagi","Pishiriq aralashmasi","Qahva qadoqli","Choy qadoqli","Quruq ovqat to‘plami","Qahva premium"] }
];

categoryCorrections.forEach((correction, index) => {
  if (categoryDefinitions[index]) {
    categoryDefinitions[index].name = correction.name;
    categoryDefinitions[index].names = correction.names;
  }
});

const categoryImages = [
  "assets/lamb.jpg",
  "assets/fruits.jpg",
  "assets/vegetables.jpg",
  "assets/milk.jpg",
  "assets/drink.jpg",
  "assets/oil.jpg",
  "assets/pasta.jpg",
  "assets/snacks.jpg",
  "assets/can.jpg",
  "assets/baby.jpg",
  "assets/products/gigiyena-toplami.jpg",
  "assets/tea.jpg"
];

categoryDefinitions.forEach((category, index) => {
  category.image = categoryImages[index];
});

function normalizeProductName(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[‘’ʻ`´]/g, "'")
    .toLowerCase();
}

function estimateNutrition(name, category) {
  const text = `${normalizeProductName(name)} ${normalizeProductName(category)}`;
  let nutrition;
  if (/uy va gigiyena|kir yuvish|shampun|sovun|tozalash|tish pastasi/.test(text)) {
    nutrition = { basis: "—", kcal: 0, protein: 0, fat: 0, carbs: 0, servingsPerUnit: 0 };
  } else if (/tuxum|egg/.test(text)) {
    nutrition = { basis: "dona", kcal: 72, protein: 6.3, fat: 4.8, carbs: 0.4 };
  } else if (/sariyog/.test(text)) {
    nutrition = { basis: "100 g", kcal: 717, protein: 0.9, fat: 81, carbs: 0.1 };
  } else if (/yog'|yog‘i|kungaboqar yog|zaytun yog|olive oil/.test(text)) {
    nutrition = { basis: "100 g", kcal: 884, protein: 0, fat: 100, carbs: 0 };
  } else if (/sut|kefir|ichimlik yogurt/.test(text)) {
    nutrition = { basis: "100 ml", kcal: 61, protein: 3.2, fat: 3.3, carbs: 4.8 };
  } else if (/qatiq|yogurt|pishloq|tvorog|qaymoq|smetana/.test(text)) {
    nutrition = { basis: "100 g", kcal: 105, protein: 5, fat: 6, carbs: 8 };
  } else if (/tuz/.test(text)) {
    nutrition = { basis: "100 g", kcal: 0, protein: 0, fat: 0, carbs: 0 };
  } else if (/suv|water/.test(text)) {
    nutrition = { basis: "100 ml", kcal: 0, protein: 0, fat: 0, carbs: 0 };
  } else if (/sharbat|cola|ichimlik|choy|qahva|sok|limonad/.test(text)) {
    nutrition = { basis: "100 ml", kcal: 42, protein: 0.1, fat: 0, carbs: 10 };
  } else if (/tovuq|kurka|parranda|chicken/.test(text)) {
    nutrition = { basis: "100 g", kcal: 165, protein: 31, fat: 3.6, carbs: 0 };
  } else if (/mol go'shti|qo'y go'shti|go'sht|qiyma|beef|lamb/.test(text)) {
    nutrition = /qo'y go'shti|lamb/.test(text)
      ? { basis: "100 g", kcal: 294, protein: 25, fat: 21, carbs: 0 }
      : { basis: "100 g", kcal: 220, protein: 26, fat: 12, carbs: 0 };
  } else if (/guruch|makaron|yorma|non|un|pasta|grechka/.test(text)) {
    nutrition = { basis: "100 g", kcal: 350, protein: 10, fat: 2, carbs: 72 };
  } else if (/yong'oq|bodom|pista/.test(text)) {
    nutrition = { basis: "100 g", kcal: 590, protein: 20, fat: 52, carbs: 20 };
  } else if (/shokolad|shirinlik|konfet|pechenye|tort|chips|asal/.test(text)) {
    nutrition = { basis: "100 g", kcal: 430, protein: 6, fat: 18, carbs: 62 };
  } else if (/meva|olma|banan|nok|apelsin|uzum|anor|qovun|tarvuz|limon|qulupnay/.test(text)) {
    nutrition = { basis: "100 g", kcal: 60, protein: 0.7, fat: 0.3, carbs: 14 };
  } else if (/sabzavot|sabzi|piyoz|kartoshka|pomidor|bodring|karam|qalampir|baqlajon/.test(text)) {
    nutrition = { basis: "100 g", kcal: 48, protein: 1.8, fat: 0.4, carbs: 10 };
  } else {
    nutrition = { basis: "100 g", kcal: 120, protein: 4, fat: 3, carbs: 20 };
  }

  const size = text.match(/(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|dona)\b/);
  if (!("servingsPerUnit" in nutrition)) {
    let servingsPerUnit = 1;
    if (size) {
      const amount = Number(size[1].replace(",", "."));
      if (nutrition.basis === "dona" && size[2] === "dona") servingsPerUnit = amount;
      else if (nutrition.basis === "100 ml") {
        if (size[2] === "l") servingsPerUnit = amount * 10;
        if (size[2] === "ml") servingsPerUnit = amount / 100;
        if (size[2] === "kg") servingsPerUnit = amount * 10;
      } else if (nutrition.basis === "100 g") {
        if (size[2] === "kg") servingsPerUnit = amount * 10;
        if (size[2] === "g") servingsPerUnit = amount / 100;
        if (size[2] === "l") servingsPerUnit = amount * 9.2;
        if (size[2] === "ml") servingsPerUnit = amount * 0.0092;
      }
    }
    nutrition.servingsPerUnit = servingsPerUnit;
  }
  return nutrition;
}

const categories = categoryDefinitions.map((category, index) => ({
  ...category,
  id: `cat-${index}`,
  products: category.names.map((name, i) => {
    const discount = i % 7 === 0 ? 15 : i % 5 === 0 ? 10 : i % 9 === 0 ? 20 : 0;
    const base = 9000 + ((i * 1379 + index * 4311) % 80000);
    const price = Math.round(base / 100) * 100;
    return {
      id: `${index}-${i}`,
      name,
      category: category.name,
      price,
      oldPrice: discount ? Math.round(price / (1 - discount / 100) / 100) * 100 : null,
      discount,
      nutrition: estimateNutrition(name, category.name),
      image: getProductImage(name, category.name),
      description: `${name} — Korzinka sifat standartlariga mos, kundalik xaridlar uchun qulay va sifatli mahsulot.`
    };
  })
}));

const allProducts = categories.flatMap(category => category.products);
const cart = JSON.parse(sessionStorage.getItem("korzinka-cart") || "{}");
let cartBudget = Number(localStorage.getItem("korzinka-budget-limit")) || 0;
let authRole = "user";
let authMode = "login";
const recipeDefinitions = [
  {
    id: "osh",
    name: "Osh",
    description: "Guruch, go‘sht va sabzavotlardan tayyorlanadigan klassik taom.",
    baseServings: 4,
    ingredients: [
      { productName: "Guruch", matchTerms: ["guruch"], amount: 400, unit: "g", cartUnits: 0.4 },
      { productName: "Mol go‘shti", matchTerms: ["mol go'shti"], amount: 500, unit: "g", cartUnits: 1 },
      { productName: "Sabzi", matchTerms: ["sabzi"], amount: 300, unit: "g", cartUnits: 1 },
      { productName: "Piyoz", matchTerms: ["piyoz"], amount: 150, unit: "g", cartUnits: 1 },
      { productName: "O‘simlik yog‘i", matchTerms: ["kungaboqar yog", "zaytun yog"], amount: 100, unit: "ml", cartUnits: 0.1 },
      { productName: "Zira", matchTerms: ["zira"], amount: 5, unit: "g", cartUnits: 0.1 },
      { productName: "Tuz", matchTerms: ["tuz"], amount: 10, unit: "g", cartUnits: 0.01 }
    ]
  },
  {
    id: "manti",
    name: "Manti",
    description: "Uy sharoitida tayyorlanadigan go‘shtli manti.",
    baseServings: 4,
    ingredients: [
      { productName: "Un", matchTerms: ["un"], amount: 500, unit: "g", cartUnits: 1 },
      { productName: "Mol go‘shti qiymasi", matchTerms: ["mol go'shti qiymasi", "qiyma"], amount: 400, unit: "g", cartUnits: 1 },
      { productName: "Piyoz", matchTerms: ["piyoz"], amount: 250, unit: "g", cartUnits: 1 },
      { productName: "Tuxum", matchTerms: ["tuxum"], amount: 1, unit: "dona", cartUnits: 0.1 },
      { productName: "Tuz", matchTerms: ["tuz"], amount: 8, unit: "g", cartUnits: 0.01 },
      { productName: "Suv", matchTerms: ["suv"], amount: 150, unit: "ml", cartUnits: 0.03 }
    ]
  },
  {
    id: "somsa",
    name: "Somsa",
    description: "Piyoz va go‘shtli masalliqli tandir somsasi.",
    baseServings: 4,
    ingredients: [
      { productName: "Un", matchTerms: ["un"], amount: 400, unit: "g", cartUnits: 1 },
      { productName: "Qo‘y go‘shti", matchTerms: ["qo'y go'shti"], amount: 400, unit: "g", cartUnits: 1 },
      { productName: "Piyoz", matchTerms: ["piyoz"], amount: 250, unit: "g", cartUnits: 1 },
      { productName: "O‘simlik yog‘i", matchTerms: ["kungaboqar yog", "zaytun yog"], amount: 50, unit: "ml", cartUnits: 0.05 },
      { productName: "Tuz", matchTerms: ["tuz"], amount: 8, unit: "g", cartUnits: 0.01 },
      { productName: "Zira", matchTerms: ["zira"], amount: 5, unit: "g", cartUnits: 0.1 }
    ]
  }
];
const recipeServings = Object.fromEntries(recipeDefinitions.map(recipe => [recipe.id, recipe.baseServings]));
const cityFactors = {
  "Toshkent": 1, "Toshkent viloyati": 1.03, "Samarqand": 1.05,
  "Samarqand viloyati": 1.07, "Andijon": 1.09, "Farg‘ona": 1.08,
  "Qo‘qon": 1.08, "Namangan": 1.10, "Buxoro": 1.12, "Navoiy": 1.13,
  "Jizzax": 1.11, "Qarshi": 1.14, "Termiz": 1.16
};
let selectedCity = localStorage.getItem("korzinka-city") || "Toshkent";

function regionalPrice(product) {
  const factor = cityFactors[selectedCity] || 1;
  return Math.round(product.price * factor / 100) * 100;
}

function regionalOldPrice(product) {
  return product.oldPrice ? Math.round(product.oldPrice * (cityFactors[selectedCity] || 1) / 100) * 100 : null;
}

const heroSlides = [
  { title: "Bu hafta super narxlar", text: "Sizga yoqadigan mahsulotlarda chegirmalar", button: "Sotib olish", image: unsplash("photo-1542838132-92c53300491e", 1600) },
  { title: "Yangi mahsulotlar", text: "Har kuni yangilangan keng assortiment", button: "Katalogni ko‘rish", image: unsplash("photo-1601599561213-832382fd4848", 1600) },
  { title: "Korzinka Go", text: "Buyurtmangiz 50 daqiqada uyingizda", button: "Yetkazib berish", image: unsplash("photo-1542838132-92c53300491e", 1600) }
];

function formatPrice(value) {
  return new Intl.NumberFormat("uz-UZ").format(value) + " so'm";
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderHero() {
  const track = document.getElementById("heroTrack");
  const dots = document.getElementById("heroDots");
  track.innerHTML = heroSlides.map(slide => `
    <div class="hero-slide" style="background-image:url('${slide.image}')">
      <div class="hero-content"><h2>${slide.title}</h2><p>${slide.text}</p><button>${slide.button}</button></div>
    </div>`).join("");
  dots.innerHTML = heroSlides.map((_, i) => `<button class="${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="${i + 1}-slayd"></button>`).join("");
}

let heroIndex = 0;
function moveHero(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  const track = document.getElementById("heroTrack");
  if (!track) return;
  track.style.transform = `translateX(-${heroIndex * 100}%)`;
  document.querySelectorAll(".hero-dots button").forEach((dot, i) => dot.classList.toggle("active", i === heroIndex));
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = categories.slice(0, 12).map(category => `
    <button class="category-card" data-category="${category.id}">
      <img src="${category.image}" alt="${category.name}">
      <span>${category.name}</span>
    </button>`).join("");
  document.getElementById("catalogList").innerHTML = categories.map(category => `
    <button class="catalog-category" data-category="${category.id}">
      <img src="${category.image}" alt="${category.name}">
      <span>${category.name}</span>
    </button>`).join("");
}

function productCard(product) {
  const quantity = cart[product.id] || 0;
  return `
    <article class="product-card" data-product="${product.id}">
      ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ""}
      <button class="favorite-button" aria-label="Sevimli" data-favorite="${product.id}">♡</button>
      <div class="product-image-wrap" data-open-product="${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <button class="product-name" data-open-product="${product.id}"><strong>${product.name}</strong></button>
        <div class="price-line">
          <span class="price">${formatPrice(regionalPrice(product))}</span>
          ${product.oldPrice ? `<span class="old-price">${formatPrice(regionalOldPrice(product))}</span>` : ""}
        </div>
        ${quantity ? `
          <div class="qty-control">
            <button data-minus="${product.id}" aria-label="Kamaytirish">−</button>
            <span>${quantity}</span>
            <button data-plus="${product.id}" aria-label="Ko‘paytirish">+</button>
          </div>` : `
          <button class="add-button" data-add="${product.id}">Savatga</button>`}
      </div>
    </article>`;
}

function renderProducts() {
  const promo = allProducts.filter(p => p.discount).slice(0, 10);
  const top = allProducts.slice(0, 10);
  document.getElementById("promoProducts").innerHTML = promo.slice(0, 5).map(productCard).join("");
  document.getElementById("topProducts").innerHTML = top.map(productCard).join("");
  document.querySelectorAll('[data-view-all="top"], [data-view-all="promotions"]').forEach(button => {
    button.addEventListener("click", () => openCatalogPage(button.dataset.viewAll));
  });
}

function getProduct(id) {
  return allProducts.find(product => product.id === id);
}

function saveCart() {
  sessionStorage.setItem("korzinka-cart", JSON.stringify(cart));
}

function updateCart(productId, change) {
  cart[productId] = (cart[productId] || 0) + change;
  if (cart[productId] <= 0) delete cart[productId];
  saveCart();
  renderCart();
  renderProducts();
}

function cartSummary() {
  let count = 0, total = 0;
  Object.entries(cart).forEach(([id, quantity]) => {
    const product = getProduct(id);
    if (product) { count += quantity; total += regionalPrice(product) * quantity; }
  });
  return { count, total };
}

function calculateCartNutrition(cartState = cart) {
  const totals = { kcal: 0, protein: 0, fat: 0, carbs: 0 };
  Object.entries(cartState).forEach(([id, quantity]) => {
    const product = getProduct(id);
    if (!product?.nutrition) return;
    const servings = Number(product.nutrition.servingsPerUnit) * Number(quantity);
    totals.kcal += product.nutrition.kcal * servings;
    totals.protein += product.nutrition.protein * servings;
    totals.fat += product.nutrition.fat * servings;
    totals.carbs += product.nutrition.carbs * servings;
  });
  return {
    kcal: Math.round(totals.kcal),
    protein: Number(totals.protein.toFixed(1)),
    fat: Number(totals.fat.toFixed(1)),
    carbs: Number(totals.carbs.toFixed(1))
  };
}

function findCheaperAlternative(productId) {
  const product = getProduct(productId);
  if (!product) return null;
  const family = productSubstitutionFamily(product);
  if (!family) return null;
  return allProducts
    .filter(candidate =>
      candidate.id !== product.id &&
      productSubstitutionFamily(candidate) === family &&
      regionalPrice(candidate) < regionalPrice(product)
    )
    .sort((a, b) => regionalPrice(a) - regionalPrice(b))[0] || null;
}

function productSubstitutionFamily(product) {
  const name = normalizeProductName(product.name);
  if (/mol go'shti|beef/.test(name)) return "beef";
  if (/qo'y go'shti|lamb/.test(name)) return "lamb";
  if (/tovuq|kurka|chicken/.test(name)) return "poultry";
  if (/guruch|rice/.test(name)) return "rice";
  if (/sabzi|carrot/.test(name)) return "carrot";
  if (/piyoz|luk|onion/.test(name)) return "onion";
  if (/kartoshka|potato/.test(name)) return "potato";
  if (/pomidor|tomato/.test(name)) return "tomato";
  if (/bodring|cucumber/.test(name)) return "cucumber";
  if (/zira|cumin/.test(name)) return "cumin";
  if (/tuz|salt/.test(name)) return "salt";
  if (/kungaboqar yog|zaytun yog|olive oil/.test(name)) return "cooking-oil";
  if (/tuxum|egg/.test(name)) return "eggs";
  if (/olma|apple/.test(name)) return "apple";
  if (/banan|banana/.test(name)) return "banana";
  return null;
}

function renderCartInsights(summary) {
  const totals = calculateCartNutrition();
  document.getElementById("cartNutritionTotals").innerHTML = `
    <span><strong>${totals.kcal}</strong> kcal</span>
    <span>Oqsil <strong>${totals.protein} g</strong></span>
    <span>Yog‘ <strong>${totals.fat} g</strong></span>
    <span>Uglevod <strong>${totals.carbs} g</strong></span>
    <small>Qiymatlar taxminiy; mahsulot o‘lchami nomidan aniqlanadi.</small>`;

  const status = document.getElementById("budgetStatus");
  const suggestions = document.getElementById("budgetSuggestions");
  if (!summary.count) {
    status.textContent = "Byudjetni savatga mahsulot qo‘shganda hisoblaymiz.";
    suggestions.innerHTML = "";
    return;
  }
  if (!cartBudget) {
    status.textContent = "Byudjet limitini kiriting.";
    suggestions.innerHTML = "";
    return;
  }
  if (summary.total <= cartBudget) {
    status.textContent = `Byudjet ichida: ${formatPrice(cartBudget - summary.total)} qoldi.`;
    suggestions.innerHTML = "";
    return;
  }

  status.textContent = `Byudjetdan ${formatPrice(summary.total - cartBudget)} oshib ketdi.`;
  suggestions.innerHTML = Object.entries(cart).map(([id, quantity]) => {
    const product = getProduct(id);
    const alternative = findCheaperAlternative(id);
    if (!product) return "";
    if (alternative) {
      return `<div class="budget-suggestion">
        <span>${escapeHtml(product.name)} → ${escapeHtml(alternative.name)} (tejash: ${formatPrice((regionalPrice(product) - regionalPrice(alternative)) * quantity)})</span>
        <button type="button" data-budget-replace="${escapeHtml(product.id)}" data-budget-with="${escapeHtml(alternative.id)}">Arzonroq muqobilga almashtirish</button>
      </div>`;
    }
    return `<div class="budget-suggestion">
      <span>${escapeHtml(product.name)} uchun arzon muqobil topilmadi.</span>
      <button type="button" data-budget-reduce="${escapeHtml(product.id)}">Miqdorni 1 taga kamaytirish</button>
    </div>`;
  }).join("");
}

function renderCart() {
  const summary = cartSummary();
  document.getElementById("cartCount").textContent = summary.count;
  document.getElementById("cartTotal").textContent = formatPrice(summary.total);
  document.getElementById("drawerTotal").textContent = formatPrice(summary.total);
  renderCartInsights(summary);
  const container = document.getElementById("cartItems");
  if (!summary.count) {
    container.innerHTML = '<div class="empty-cart"><div><div style="font-size:48px">🧺</div><h3>Savatingiz bo‘sh</h3><p>Tovarlarni katalogdan qo‘shing</p></div></div>';
    return;
  }
  container.innerHTML = Object.entries(cart).map(([id, quantity]) => {
    const product = getProduct(id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div><div class="cart-item-name">${product.name}</div><div class="cart-item-price">${formatPrice(regionalPrice(product))}</div></div>
        <div class="qty-control">
          <button data-minus="${id}">−</button><span>${quantity}</span><button data-plus="${id}">+</button>
        </div>
      </div>`;
  }).join("");
}

function findRecipeProduct(ingredient) {
  const terms = ingredient.matchTerms.map(normalizeProductName);
  const candidates = allProducts.filter(product => {
    const name = normalizeProductName(product.name);
    const words = name.split(/[^a-z0-9]+/);
    return terms.some(term =>
      term.length <= 3 && !term.includes(" ")
        ? words.includes(term)
        : name.includes(term)
    );
  });
  const requestedName = normalizeProductName(ingredient.productName);
  return candidates.find(product => normalizeProductName(product.name) === requestedName) ||
    candidates.find(product => normalizeProductName(product.name).startsWith(requestedName)) ||
    candidates[0] ||
    null;
}

function resolveRecipeIngredient(ingredient) {
  const product = findRecipeProduct(ingredient);
  return { ...ingredient, product, productId: product?.id || null };
}

function formatRecipeAmount(amount) {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(1);
}

function renderRecipes() {
  const grid = document.getElementById("recipeGrid");
  grid.innerHTML = recipeDefinitions.map(recipe => {
    const servings = recipeServings[recipe.id];
    const ingredients = recipe.ingredients.map(ingredient => {
      const { product } = resolveRecipeIngredient(ingredient);
      const amount = ingredient.amount * servings / recipe.baseServings;
      return `<li class="${product ? "recipe-available" : "recipe-unavailable"}">
        <div><strong>${escapeHtml(ingredient.productName)}</strong><span>${formatRecipeAmount(amount)} ${ingredient.unit}</span></div>
        <small>${product
          ? `Katalogda topildi: ${escapeHtml(product.name)} · ${formatPrice(regionalPrice(product))}`
          : "Katalogdan topilmadi — vaqtincha yo‘q yoki muqobil kerak"}</small>
      </li>`;
    }).join("");
    const availableCount = recipe.ingredients
      .map(resolveRecipeIngredient)
      .filter(ingredient => ingredient.productId)
      .length;
    return `<article class="recipe-card">
      <div class="recipe-card-head">
        <div><h3>${escapeHtml(recipe.name)}</h3><p>${escapeHtml(recipe.description)}</p></div>
        <span>${availableCount}/${recipe.ingredients.length} topildi</span>
      </div>
      <div class="recipe-servings">
        <strong>${servings} kishilik</strong>
        <button type="button" data-recipe-minus="${recipe.id}" aria-label="Porsiyani kamaytirish">−</button>
        <button type="button" data-recipe-plus="${recipe.id}" aria-label="Porsiyani oshirish">+</button>
      </div>
      <ul class="recipe-ingredients">${ingredients}</ul>
      <button type="button" class="checkout-button" data-recipe-add="${recipe.id}">
        Barcha masalliqlarni savatchaga qo‘shish
      </button>
    </article>`;
  }).join("");
}

function addRecipeToCart(recipeId) {
  const recipe = recipeDefinitions.find(item => item.id === recipeId);
  if (!recipe) return;
  const servings = recipeServings[recipe.id];
  const availableIngredients = recipe.ingredients
    .map(resolveRecipeIngredient)
    .filter(item => item.product);

  if (!availableIngredients.length) {
    showToast("Bu retsept masalliqlari katalogdan topilmadi");
    return;
  }

  availableIngredients.forEach(ingredient => {
    const quantity = Math.max(1, Math.ceil(ingredient.cartUnits * servings / recipe.baseServings));
    const product = ingredient.product;
    cart[product.id] = (cart[product.id] || 0) + quantity;
  });
  saveCart();
  renderCart();
  renderProducts();

  const missingCount = recipe.ingredients.length - availableIngredients.length;
  showToast(missingCount
    ? `${availableIngredients.length} masalliq qo‘shildi, ${missingCount} tasi katalogda yo‘q`
    : `${recipe.name} masalliqlari savatga qo‘shildi`);
}

function openDrawer(id) {
  document.getElementById(id).classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.getElementById(id).setAttribute("aria-hidden", "false");
}
function closeDrawers() {
  document.querySelectorAll(".catalog-drawer, .cart-drawer, .account-drawer").forEach(drawer => drawer.classList.remove("open"));
  document.querySelectorAll(".catalog-drawer, .cart-drawer, .account-drawer").forEach(drawer => drawer.setAttribute("aria-hidden", "true"));
  document.getElementById("overlay").classList.remove("open");
}

function clearCart() {
  Object.keys(cart).forEach(id => delete cart[id]);
  sessionStorage.setItem("korzinka-cart", "{}");
  renderCart();
  renderProducts();
}

function exitCheckout() {
  closeModals();
  closeDrawers();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("Xariddan chiqildi");
}

function openCatalogPage(categoryId) {
  closeDrawers();
  const category = categories.find(item => item.id === categoryId);
  const title = category ? category.name : (categoryId === "promotions" ? "Maxsus takliflar" : categoryId === "top" ? "TOP-10 takliflar" : "Barcha tovarlar");
  const products = category ? category.products : categoryId === "promotions" ? allProducts.filter(p => p.discount).slice(0, 40) : allProducts.slice(0, 40);
  const section = document.querySelector("main");
  section.innerHTML = `
    <section class="section" style="margin-top:28px">
      <div class="section-heading"><h2>${title}</h2><span>${products.length} ta mahsulot</span></div>
      <div class="catalog-page-grid">${products.map(productCard).join("")}</div>
    </section>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProduct(id) {
  const product = getProduct(id);
  if (!product) return;
  document.getElementById("productModalContent").innerHTML = `
    <div class="product-detail">
      <img src="${product.image}" alt="${product.name}">
      <div>
        ${product.discount ? `<span class="discount-badge">${-product.discount}%</span>` : ""}
        <h2>${product.name}</h2>
        <div class="price">${formatPrice(regionalPrice(product))}</div>
        ${product.oldPrice ? `<div class="old-price">${formatPrice(regionalOldPrice(product))}</div>` : ""}
        <p>${product.description}</p>
        <button class="checkout-button" data-modal-add="${product.id}">Savatga qo‘shish</button>
      </div>
    </div>`;
  document.getElementById("productModal").classList.add("open");
  document.getElementById("productModal").setAttribute("aria-hidden", "false");
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
  document.getElementById(id).setAttribute("aria-hidden", "false");
}
function closeModals() {
  document.querySelectorAll(".modal").forEach(modal => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("open");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("open"), 2300);
}

async function submitOrder(form) {
  if (!supabaseClient) {
    showToast("Supabase kutubxonasi yuklanmadi");
    return false;
  }

  const summary = cartSummary();
  if (!summary.count) {
    showToast("Savat bo‘sh");
    return false;
  }

  const phone = form.querySelector('input[type="tel"]').value.trim();
  const address = form.querySelector('input[type="text"]').value.trim();
  const note = form.querySelector("textarea").value.trim();
  const items = Object.entries(cart).map(([id, quantity]) => {
    const product = getProduct(id);
    return product ? {
      product_name: product.name,
      quantity,
      unit_price: regionalPrice(product)
    } : null;
  }).filter(Boolean);

  let customerName = null;
  try {
    customerName = localStorage.getItem("korzinka-user-name");
  } catch (_) {}
  if (!customerName) {
    openModal("authModal");
    showToast("Avval ism bilan ro‘yxatdan o‘ting");
    return false;
  }

  const { error } = await supabaseClient.rpc("place_order", {
    p_customer_name: customerName,
    p_phone: phone,
    p_address: address,
    p_note: note,
    p_city: selectedCity,
    p_total: summary.total,
    p_items: items
  });
  if (error) {
    showToast(`Buyurtma saqlanmadi: ${error.message}`);
    return false;
  }

  return true;
}

async function isAdminSession() {
  if (!supabaseClient) return false;
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session) return false;
  const { data, error } = await supabaseClient.rpc("is_admin");
  return !error && data === true;
}

async function initializeAuth() {
  if (!supabaseClient) {
    openModal("authModal");
    showToast("Supabase ulanishi yuklanmadi");
    return;
  }

  const { data: { session } } = await supabaseClient.auth.getSession();
  const userName = localStorage.getItem("korzinka-user-name");
  if (session) {
    const admin = await isAdminSession();
    updateAccountUI(session.user, admin);
    if (admin) await loadAdminOrders();
  } else if (!userName) {
    openModal("authModal");
    updateAccountUI(null);
  } else {
    updateAccountUI({ email: userName, user_metadata: { full_name: userName } }, false);
  }
}

function updateAccountUI(user, isAdmin = false) {
  const label = document.getElementById("accountLabel");
  const email = document.getElementById("accountEmail");
  const role = document.getElementById("accountRole");
  const avatar = document.getElementById("accountAvatar");
  const logout = document.getElementById("userLogoutButton");
  const panelButton = document.getElementById("openAccountPanelButton");
  if (!user) {
    label.textContent = "Kirish";
    email.textContent = "Foydalanuvchi";
    role.textContent = "Tizimga kirmagansiz";
    avatar.textContent = "U";
    logout.hidden = true;
    panelButton.textContent = "Kirish";
    return;
  }
  label.textContent = isAdmin ? "Admin" : "Profil";
  email.textContent = isAdmin ? (user.email || "Admin") : (user.user_metadata?.full_name || user.email || "Foydalanuvchi");
  role.textContent = isAdmin ? "Administrator" : "Mijoz";
  avatar.textContent = ((isAdmin ? user.email : (user.user_metadata?.full_name || user.email)) || "U")[0].toUpperCase();
  logout.hidden = false;
  panelButton.textContent = isAdmin ? "Admin panelni ochish" : "Admin kirishi";
}

function selectAuthRole(role) {
  authRole = role;
  document.querySelectorAll("[data-auth-role]").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.authRole === role);
  });
  const isAdmin = role === "admin";
  document.getElementById("authName").hidden = isAdmin;
  document.getElementById("authName").required = !isAdmin;
  document.getElementById("authEmail").hidden = !isAdmin;
  document.getElementById("authEmail").required = isAdmin;
  document.getElementById("authPassword").hidden = !isAdmin;
  document.getElementById("authPassword").required = isAdmin;
  document.getElementById("authSubmitButton").textContent = isAdmin ? "Admin sifatida kirish" : "Davom etish";
}

async function openAccount() {
  if (!supabaseClient) { openModal("authModal"); return; }
  const { data: { session } } = await supabaseClient.auth.getSession();
  const admin = session ? await isAdminSession() : false;
  const userName = localStorage.getItem("korzinka-user-name");
  if (!session && !userName) { openModal("authModal"); return; }
  updateAccountUI(session?.user || (userName ? { email: userName } : null), admin);
  openDrawer("accountDrawer");
}

async function openAdminPanel() {
  if (await isAdminSession()) {
    closeModals();
    openModal("adminPanelModal");
    await loadAdminOrders();
  } else {
    openModal("adminLoginModal");
  }
}

async function loadAdminOrders() {
  const panel = document.getElementById("adminOrdersPanel");
  panel.innerHTML = "<p>Yuklanmoqda...</p>";
  const { data, error } = await supabaseClient
    .from("orders")
    .select("*,order_items(*)")
    .order("created_at", { ascending: false });
  if (error) {
    panel.innerHTML = `<p>Buyurtmalar yuklanmadi: ${error.message}</p>`;
    return;
  }
  if (!data?.length) {
    panel.innerHTML = "<p>Hozircha buyurtmalar yo‘q.</p>";
    return;
  }
  panel.innerHTML = `<div class="admin-orders-list">${data.map(order => `
    <article class="admin-order">
      <div>
        <div class="admin-order-heading">
          <strong>#${escapeHtml(order.id)} — ${escapeHtml(order.status)}</strong>
          <button type="button" class="admin-delete-order" data-delete-order="${escapeHtml(order.id)}">O‘chirish</button>
        </div>
        <small>${escapeHtml(order.customer_name || "Ismsiz foydalanuvchi")}</small>
        <small>${new Date(order.created_at).toLocaleString("uz-UZ")}</small>
      </div>
      <div>
        <strong>${escapeHtml(order.phone)}</strong>
        <small>${escapeHtml([order.city, order.address].filter(Boolean).join(" — "))}</small>
      </div>
      <div>
        <strong>${formatPrice(order.total)}</strong>
        <small>Izoh: ${escapeHtml(order.note || "Yo‘q")}</small>
      </div>
      <div class="admin-order-items">
        <strong>Mahsulotlar</strong>
        ${(order.order_items || []).map(item => `
          <small>${escapeHtml(item.product_name)} × ${escapeHtml(item.quantity)}</small>
          <small>${formatPrice(item.unit_price)} / dona · Jami ${formatPrice(Number(item.unit_price) * Number(item.quantity))}</small>
        `).join("")}
      </div>
    </article>`).join("")}</div>`;
}

async function loadAdminProducts() {
  const panel = document.getElementById("adminProductList");
  panel.innerHTML = "<p>Yuklanmoqda...</p>";
  const { data, error } = await supabaseClient
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    panel.innerHTML = `<p>Mahsulotlar yuklanmadi: ${error.message}</p>`;
    return;
  }
  panel.innerHTML = data?.length ? data.map(product => `
    <article class="admin-product-row">
      <img src="${product.image || "assets/fruits.jpg"}" alt="${product.name}">
      <div><strong>${product.name}</strong><small>${product.category} — ${formatPrice(product.price)}</small></div>
      <div class="admin-row-actions">
        <button type="button" data-edit-product="${product.id}">Tahrirlash</button>
        <button type="button" class="delete" data-delete-product="${product.id}">O‘chirish</button>
      </div>
    </article>`).join("") : "<p>Mahsulotlar yo‘q.</p>";
}

async function loadPublicProducts() {
    if (!supabaseClient) return;
    const { data, error } = await supabaseClient
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data?.length) return;
    allProducts.splice(0, allProducts.length, ...allProducts.filter(product => !String(product.id).startsWith("db-")));
    data.forEach((product, index) => {
      allProducts.push({
        id: `db-${product.id}`,
        name: product.name,
        category: product.category,
        price: Number(product.price),
        oldPrice: null,
        discount: 0,
        nutrition: estimateNutrition(product.name, product.category),
        image: product.image || "assets/fruits.jpg",
        description: product.description || `${product.name} — Korzinka mahsuloti.`,
        dbId: product.id
      });
    });
    renderProducts();
    renderCart();
    renderRecipes();
}

function renderNews() {
  document.getElementById("newsGrid").innerHTML = [
    ["photo-1604719312566-8912e9227c6a", "Doimiy aksiya", "Narxlar nomutanosibligi haqida"],
    ["photo-1534723452862-4c874018d66d", "Doimiy aksiya", "Yaroqlilik muddati o‘tgan mahsulot aksiyasi"],
    ["photo-1542838132-92c53300491e", "Korzinka Go", "Tez yetkazib berish yangi hududlarda"]
  ].map(([image, label, title]) => `
    <article class="news-card"><img src="${unsplash(image, 800)}" alt="${title}"><div><h3>${title}</h3><p>${label}</p></div></article>`).join("");
}

const storeLocations = {
  "Toshkent": ["Shahrisabz ko‘chasi, 3", "Chilonzor, 11-mavze", "Beruniy, 24", "Muqimiy, 12", "Sergeli, 4", "Yashnobod, 1"],
  "Toshkent viloyati": ["Chirchiq, Alisher Navoiy ko‘chasi", "Olmaliq, Mustaqillik ko‘chasi", "Nurafshon, Bunyodkor ko‘chasi", "Bekobod, Do‘stlik ko‘chasi"],
  "Samarqand": ["O‘zbekiston ko‘chasi, 42", "Registon ko‘chasi, 18", "Bulung‘ur yo‘li, 7"],
  "Samarqand viloyati": ["Kattaqo‘rg‘on, Markaziy ko‘cha", "Urgut, Navoiy ko‘chasi"],
  "Andijon": ["Boburshoh ko‘chasi, 18", "A. O‘rinboyev ko‘chasi, 5"],
  "Farg‘ona": ["I. Karimov ko‘chasi, 23", "Al-Farg‘oni ko‘chasi, 9"],
  "Qo‘qon": ["Istiqlol ko‘chasi, 31", "Bog‘bon ko‘chasi, 12"],
  "Namangan": ["O‘zbekiston ko‘chasi, 10", "Alisher Navoiy ko‘chasi, 20"],
  "Buxoro": ["Muhammad Iqbol ko‘chasi, 14", "G‘ijduvon yo‘li, 6"],
  "Navoiy": ["Galaba shoh ko‘chasi, 21", "Navoiy ko‘chasi, 9"],
  "Jizzax": ["Mustaqillik ko‘chasi, 35", "Sh. Rashidov ko‘chasi, 8"],
  "Qarshi": ["O‘zbekiston ko‘chasi, 32", "Chinobod ko‘chasi, 4"],
  "Termiz": ["Amir Temur ko‘chasi, 27", "At-Termiziy ko‘chasi, 11"]
};

function renderStores() {
  const locations = storeLocations[selectedCity] || storeLocations["Toshkent"];
  document.getElementById("storeCityFilter").innerHTML = `${selectedCity} <span>›</span>`;
  document.getElementById("storeGrid").innerHTML = locations.map((address, index) => `
    <article class="store-card">
      <h3>Korzinka ${selectedCity} ${index + 1}</h3>
      <p>${address}</p>
      <p>Har kuni 08:00–23:00</p>
      <span class="store-status">Ochiq</span>
    </article>`).join("");
}

function setupSearch() {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    if (!query) { results.classList.remove("open"); results.innerHTML = ""; return; }
    const matches = allProducts.filter(product => product.name.toLowerCase().includes(query)).slice(0, 8);
    results.innerHTML = matches.length ? matches.map(product => `
      <button class="search-item" data-open-product="${product.id}">
        <img src="${product.image}" alt="${product.name}">
        <span><strong>${product.name}</strong><br>${formatPrice(regionalPrice(product))}</span>
      </button>`).join("") : "<div style='padding:16px'>So‘raganingizni topa olmadik</div>";
    results.classList.add("open");
  });
  document.getElementById("searchForm").addEventListener("submit", event => {
    event.preventDefault();
  });
}

function setupCities() {
  const cities = ["Toshkent", "Toshkent viloyati", "Samarqand", "Samarqand viloyati", "Andijon", "Farg‘ona", "Qo‘qon", "Namangan", "Buxoro", "Navoiy", "Jizzax", "Qarshi", "Termiz"];
  document.getElementById("cityList").innerHTML = cities.map(city => `<button data-city="${city}">${city}</button>`).join("");
  document.getElementById("cityName").textContent = selectedCity;
}

document.addEventListener("error", event => {
  const image = event.target;
  if (image.tagName !== "IMG" || image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  const label = (image.alt || "Korzinka").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#fdebec"/><circle cx="300" cy="220" r="110" fill="#f4bfc2"/><path d="M220 220h160l-20 130h-120z" fill="#d71920"/><text x="300" y="410" text-anchor="middle" font-family="Arial" font-size="32" fill="#9e1116">${label}</text></svg>`;
  image.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}, true);

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const openProductButton = event.target.closest("[data-open-product]");
  const category = event.target.closest("[data-category]");
  const favorite = event.target.closest("[data-favorite]");
  const city = event.target.closest("[data-city]");
  const modalAdd = event.target.closest("[data-modal-add]");

  if (add) updateCart(add.dataset.add, 1);
  if (plus) updateCart(plus.dataset.plus, 1);
  if (minus) updateCart(minus.dataset.minus, -1);
  if (openProductButton) {
    openProduct(openProductButton.dataset.openProduct);
    document.getElementById("searchResults").classList.remove("open");
  }
  if (category) openCatalogPage(category.dataset.category);
  if (favorite) { favorite.classList.toggle("active"); favorite.textContent = favorite.classList.contains("active") ? "♥" : "♡"; showToast(favorite.classList.contains("active") ? "Sevimlilarga qo‘shildi" : "Sevimlilardan olib tashlandi"); }
  if (city) {
    selectedCity = city.dataset.city;
    localStorage.setItem("korzinka-city", selectedCity);
    document.getElementById("cityName").textContent = selectedCity;
    closeModals();
    renderProducts();
    renderCart();
    renderStores();
    showToast(`${selectedCity}: narxlar yangilandi`);
  }
  if (modalAdd) { updateCart(modalAdd.dataset.modalAdd, 1); closeModals(); showToast("Savatga qo‘shildi"); }
});

document.getElementById("catalogButton").addEventListener("click", () => openDrawer("catalogDrawer"));
document.getElementById("cartButton").addEventListener("click", () => openDrawer("cartDrawer"));
document.getElementById("closeCatalog").addEventListener("click", closeDrawers);
document.getElementById("closeCart").addEventListener("click", closeDrawers);
document.getElementById("closeAccount").addEventListener("click", closeDrawers);
document.getElementById("overlay").addEventListener("click", closeDrawers);
document.getElementById("clearCartButton").addEventListener("click", () => {
  if (!cartSummary().count) {
    showToast("Savat allaqachon bo‘sh");
    return;
  }
  clearCart();
  showToast("Savat tozalandi");
});
const budgetLimitInput = document.getElementById("budgetLimit");
budgetLimitInput.value = cartBudget || "";
budgetLimitInput.addEventListener("input", () => {
  cartBudget = Math.max(0, Number(budgetLimitInput.value) || 0);
  localStorage.setItem("korzinka-budget-limit", String(cartBudget));
  renderCart();
});
document.getElementById("cartInsights").addEventListener("click", event => {
  const replace = event.target.closest("[data-budget-replace]");
  const reduce = event.target.closest("[data-budget-reduce]");
  if (replace) {
    const oldId = replace.dataset.budgetReplace;
    const newId = replace.dataset.budgetWith;
    const oldProduct = getProduct(oldId);
    const newProduct = getProduct(newId);
    const quantity = cart[oldId] || 0;
    if (!oldProduct || !newProduct || !quantity ||
      productSubstitutionFamily(oldProduct) !== productSubstitutionFamily(newProduct) ||
      regionalPrice(newProduct) >= regionalPrice(oldProduct)) {
      showToast("Bu arzon muqobil endi mavjud emas");
      renderCart();
      return;
    }
    cart[newId] = (cart[newId] || 0) + quantity;
    delete cart[oldId];
    saveCart();
    renderCart();
    renderProducts();
    showToast(`${newProduct.name} arzon muqobilga almashtirildi`);
  } else if (reduce) {
    updateCart(reduce.dataset.budgetReduce, -1);
    showToast("Mahsulot miqdori kamaytirildi");
  }
});
document.getElementById("recipeGrid").addEventListener("click", event => {
  const minus = event.target.closest("[data-recipe-minus]");
  const plus = event.target.closest("[data-recipe-plus]");
  const add = event.target.closest("[data-recipe-add]");
  if (minus || plus) {
    const recipeId = (minus || plus).dataset.recipeMinus || (minus || plus).dataset.recipePlus;
    const next = recipeServings[recipeId] + (plus ? 1 : -1);
    recipeServings[recipeId] = Math.max(1, Math.min(20, next));
    renderRecipes();
  } else if (add) {
    addRecipeToCart(add.dataset.recipeAdd);
  }
});
document.getElementById("continueShoppingButton").addEventListener("click", () => {
  closeModals();
  closeDrawers();
  document.getElementById("categorySection").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("exitCheckoutButton").addEventListener("click", exitCheckout);
document.getElementById("cityButton").addEventListener("click", () => openModal("cityModal"));
document.getElementById("storeCityFilter").addEventListener("click", () => openModal("cityModal"));
document.getElementById("downloadAppButton").addEventListener("click", () => openModal("appModal"));
document.getElementById("accountButton").addEventListener("click", openAccount);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cartSummary().count) openModal("checkoutModal");
  else showToast("Savat bo‘sh");
});
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closeModals));
document.querySelectorAll(".modal").forEach(modal => modal.addEventListener("click", event => { if (event.target === modal) closeModals(); }));
document.getElementById("heroPrev").addEventListener("click", () => moveHero(heroIndex - 1));
document.getElementById("heroNext").addEventListener("click", () => moveHero(heroIndex + 1));
document.getElementById("heroDots").addEventListener("click", event => { if (event.target.dataset.slide) moveHero(Number(event.target.dataset.slide)); });
document.getElementById("brandButton").addEventListener("click", () => location.reload());
document.querySelectorAll("[data-nav]").forEach(button => button.addEventListener("click", () => {
  const target = document.getElementById(button.dataset.nav);
  if (target) target.scrollIntoView({ behavior: "smooth" });
}));
document.querySelectorAll("[data-view-all='news']").forEach(button => button.addEventListener("click", () => document.getElementById("news").scrollIntoView({ behavior: "smooth" })));
document.querySelectorAll("[data-auth-role]").forEach(button => {
  button.addEventListener("click", () => {
    selectAuthRole(button.dataset.authRole);
  });
});
document.getElementById("authForm").addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("authName").value.trim();
  if (authRole === "admin") {
    if (!supabaseClient) { showToast("Supabase ulanishi yo‘q"); return; }
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      showToast(`Admin kirishida xato: ${error.message}`);
      return;
    }
    if (!(await isAdminSession())) {
      await supabaseClient.auth.signOut();
      showToast("Bu hisob admin huquqiga ega emas");
      return;
    }
  } else {
    if (!name) { showToast("Ismingizni kiriting"); return; }
    localStorage.setItem("korzinka-user-name", name);
    closeModals();
    updateAccountUI({ email: name, user_metadata: { full_name: name } }, false);
    showToast(`Xush kelibsiz, ${name}`);
    return;
  }
  closeModals();
  const { data: { session } } = await supabaseClient.auth.getSession();
  const admin = await isAdminSession();
  updateAccountUI(session?.user || null, admin);
  if (admin) {
    openModal("adminPanelModal");
    await loadAdminOrders();
  }
  showToast(admin ? "Admin panel ochildi" : "Tizimga kirdingiz");
});
document.getElementById("adminLoginForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) {
    showToast("Supabase kutubxonasi yuklanmadi");
    return;
  }
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    showToast(`Kirish xatosi: ${error.message}`);
    return;
  }
  const admin = await isAdminSession();
  if (!admin) {
    await supabaseClient.auth.signOut();
    showToast("Bu hisob admin huquqiga ega emas");
    return;
  }
  closeModals();
  openModal("adminPanelModal");
  await loadAdminOrders();
  showToast("Admin panel ochildi");
});
document.getElementById("checkoutForm").addEventListener("submit", async event => {
  event.preventDefault();
  const saved = await submitOrder(event.currentTarget);
  if (!saved) return;
  closeDrawers();
  closeModals();
  clearCart();
  openModal("orderSuccessModal");
});

document.querySelectorAll("[data-admin-tab]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    const isProducts = button.dataset.adminTab === "products";
    document.getElementById("adminOrdersPanel").hidden = isProducts;
    document.getElementById("adminProductsPanel").hidden = !isProducts;
    if (isProducts) loadAdminProducts();
    else loadAdminOrders();
  });
});

document.getElementById("adminOrdersPanel").addEventListener("click", async event => {
  const button = event.target.closest("[data-delete-order]");
  if (!button) return;

  const orderId = Number(button.dataset.deleteOrder);
  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    showToast("Buyurtma raqami noto‘g‘ri");
    return;
  }
  if (!confirm(`#${orderId} buyurtma va uning mahsulotlari o‘chirilsinmi?`)) return;

  button.disabled = true;
  const { data: deleted, error } = await supabaseClient.rpc("delete_order", {
    p_order_id: orderId
  });
  if (error) {
    button.disabled = false;
    showToast(`Buyurtma o‘chirilmadi: ${error.message}`);
    return;
  }
  if (!deleted) {
    button.disabled = false;
    showToast(`Buyurtma #${orderId} topilmadi`);
    return;
  }

  await loadAdminOrders();
  showToast(`#${orderId} buyurtma o‘chirildi`);
});

document.getElementById("adminLogoutButton").addEventListener("click", async () => {
  if (supabaseClient) await supabaseClient.auth.signOut();
  localStorage.removeItem("korzinka-user-name");
  clearCart();
  closeModals();
  updateAccountUI(null);
  showToast("Admin tizimdan chiqdi");
});
document.getElementById("userLogoutButton").addEventListener("click", async () => {
  if (supabaseClient) await supabaseClient.auth.signOut();
  localStorage.removeItem("korzinka-user-name");
  clearCart();
  closeDrawers();
  updateAccountUI(null);
  openModal("authModal");
  showToast("Profildan chiqdingiz");
});
document.getElementById("openAccountPanelButton").addEventListener("click", async () => {
  closeDrawers();
  if (await isAdminSession()) {
    openModal("adminPanelModal");
    await loadAdminOrders();
  } else {
    closeModals();
    selectAuthRole("admin");
    openModal("authModal");
  }
});

document.getElementById("adminProductForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) {
    showToast("Supabase yuklanmadi");
    return;
  }
  const id = document.getElementById("productId").value;
  const payload = {
    name: document.getElementById("productName").value.trim(),
    category: document.getElementById("productCategory").value.trim(),
    price: Number(document.getElementById("productPrice").value),
    image: document.getElementById("productImage").value.trim() || null,
    description: null
  };
  const request = id
    ? supabaseClient.from("products").update(payload).eq("id", Number(id))
    : supabaseClient.from("products").insert(payload);
  const { error } = await request;
  if (error) {
    showToast(`Mahsulot saqlanmadi: ${error.message}`);
    return;
  }
  event.currentTarget.reset();
  document.getElementById("productId").value = "";
  await loadAdminProducts();
  await loadPublicProducts();
  showToast("Mahsulot saqlandi");
});

document.getElementById("adminProductList").addEventListener("click", async event => {
  const edit = event.target.closest("[data-edit-product]");
  const remove = event.target.closest("[data-delete-product]");
  if (edit) {
    const { data, error } = await supabaseClient
      .from("products")
      .select("*")
      .eq("id", Number(edit.dataset.editProduct))
      .single();
    if (!error && data) {
      document.getElementById("productId").value = data.id;
      document.getElementById("productName").value = data.name;
      document.getElementById("productCategory").value = data.category;
      document.getElementById("productPrice").value = data.price;
      document.getElementById("productImage").value = data.image || "";
    }
  }
  if (remove && confirm("Mahsulot o‘chirilsinmi?")) {
    const { error } = await supabaseClient
      .from("products")
      .delete()
      .eq("id", Number(remove.dataset.deleteProduct));
    if (error) showToast(`O‘chirishda xato: ${error.message}`);
    else {
      await loadAdminProducts();
      await loadPublicProducts();
      showToast("Mahsulot o‘chirildi");
    }
  }
});

renderHero();
renderCategories();
renderProducts();
renderRecipes();
renderCart();
renderNews();
setupSearch();
setupCities();
renderStores();
loadPublicProducts();
initializeAuth();
setInterval(() => {
  if (document.getElementById("heroTrack")) moveHero(heroIndex + 1);
}, 6500);
