/* ==========================================================================
   MAISON D'OR — Online Parfumeriya Vanilla JS Funksional Tizimi
   ========================================================================== */

"use strict";

// Rasm yuklanmay qolganda ishlaydigan hashamatli fallback SVG
const LUX_FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#efe7da"/>
      <rect x="145" y="135" width="110" height="150" rx="18" fill="#0c0c0f"/>
      <rect x="175" y="95" width="50" height="40" rx="6" fill="#c59b27"/>
      <text x="200" y="218" text-anchor="middle" fill="#e0b845" font-family="Georgia, serif" font-size="22" letter-spacing="3">M’OR</text>
    </svg>
  `);

const DELIVERY_PRICE = 25000;

// 13 ta Parfyumeriya Kategoriyasi
const CATEGORIES = [
  "Erkaklar atirlari",
  "Ayollar atirlari",
  "Uniseks atirlar",
  "Niche parfyumeriya",
  "Original atirlar",
  "Mini atirlar",
  "Tester atirlar",
  "Atir sovg‘a to‘plamlari",
  "Parfyum, Eau de Parfum va Eau de Toilette",
  "Body mist",
  "Atir moylari",
  "Uy uchun aromatlar",
  "Parfyumeriya aksessuarlari"
];

// 16 ta Mashhur Brend
const BRANDS = [
  { name: "Dior", country: "Fransiya", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=75" },
  { name: "Chanel", country: "Fransiya", image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=600&q=75" },
  { name: "Gucci", country: "Italiya", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=75" },
  { name: "Versace", country: "Italiya", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=75" },
  { name: "Tom Ford", country: "AQSh", image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=75" },
  { name: "Yves Saint Laurent", country: "Fransiya", image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=600&q=75" },
  { name: "Giorgio Armani", country: "Italiya", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=75" },
  { name: "Paco Rabanne", country: "Ispaniya", image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=75" },
  { name: "Carolina Herrera", country: "AQSh", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=75" },
  { name: "Creed", country: "Fransiya / Buyuk Britaniya", image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=600&q=75" },
  { name: "Xerjoff", country: "Italiya", image: "https://images.unsplash.com/photo-1608528577891-eb055944f2e7?auto=format&fit=crop&w=600&q=75" },
  { name: "Lattafa", country: "BAA", image: "https://images.unsplash.com/photo-1619994403073-2cec844b9e63?auto=format&fit=crop&w=600&q=75" },
  { name: "Maison Francis Kurkdjian", country: "Fransiya", image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=600&q=75" },
  { name: "Burberry", country: "Buyuk Britaniya", image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=600&q=75" },
  { name: "Dolce & Gabbana", country: "Italiya", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=75" },
  { name: "Jean Paul Gaultier", country: "Fransiya", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=75" }
];

// Parfyumeriya mahsulotlari bazasi (har bir hajm uchun narx koeffitsienti hisoblanadi)
const PERFUMES = [
  {
    id: 1,
    name: "Sauvage Elixir",
    brand: "Dior",
    gender: "Erkaklar",
    category: "Erkaklar atirlari",
    concentration: "Parfyum (Extrait)",
    basePrice: 1850000,
    oldPrice: 2150000,
    discount: 14,
    rating: 4.9,
    volumes: ["50 ml", "75 ml", "100 ml"],
    defaultVolume: "75 ml",
    popular: true,
    bestseller: true,
    isNew: false,
    season: "Kuz va Qish",
    occasion: "Kechki uchrashuvlar va rasmiy tadbirlar",
    topNotes: "Dolchin, muskat yong‘og‘i, kardamon, greyfurt",
    heartNotes: "Lavanda ekstrakti",
    baseNotes: "Sandal yog‘i, qahrabo, pachuli, vetiver",
    description: "Ziravorli, chuqur va o‘ziga ishonch bag‘ishlovchi yuqori konsentratsiyali erkaklar ifori.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Coco Mademoiselle",
    brand: "Chanel",
    gender: "Ayollar",
    category: "Ayollar atirlari",
    concentration: "Eau de Parfum",
    basePrice: 1720000,
    oldPrice: 1950000,
    discount: 12,
    rating: 4.9,
    volumes: ["30 ml", "50 ml", "100 ml"],
    defaultVolume: "50 ml",
    popular: true,
    bestseller: true,
    isNew: false,
    season: "Barcha mavsumlar",
    occasion: "Ish uchrashuvlari, sayr va tantanalar",
    topNotes: "Apelsin, mandarin, bergamot, apelsin guli",
    heartNotes: "Turk atirguli, yasemin, mimoza, ilang-ilang",
    baseNotes: "Pachuli, oq mushk, vanil, vetiver",
    description: "Nafis, zamonaviy va ayollik jozibasini namoyon etuvchi sharqona-gulli kompozitsiya.",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Oud Wood",
    brand: "Tom Ford",
    gender: "Uniseks",
    category: "Niche parfyumeriya",
    concentration: "Eau de Parfum",
    basePrice: 2450000,
    oldPrice: null,
    discount: 0,
    rating: 4.8,
    volumes: ["50 ml", "100 ml"],
    defaultVolume: "100 ml",
    popular: true,
    bestseller: false,
    isNew: true,
    season: "Kuz va Qish",
    occasion: "Maxsus kechalar va nafis muhit",
    topNotes: "Pushti qalampir, kardamon",
    heartNotes: "Ud yog‘ochi, sandal, vetiver",
    baseNotes: "Tonka loviyasi, vanil, qahrabo",
    description: "Ekzotik ud yog‘ochi, kardamon va issiq vanilning muvozanatli uniseks talqini.",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    gender: "Uniseks",
    category: "Niche parfyumeriya",
    concentration: "Eau de Parfum",
    basePrice: 2980000,
    oldPrice: 3300000,
    discount: 10,
    rating: 5.0,
    volumes: ["30 ml", "75 ml", "100 ml"],
    defaultVolume: "75 ml",
    popular: true,
    bestseller: true,
    isNew: false,
    season: "Bahor, Kuz va Qish",
    occasion: "Tantanali kechalar va unutilmas uchrashuvlar",
    topNotes: "Za’faron, yasemin",
    heartNotes: "Qahrabo yog‘ochi, ambergris",
    baseNotes: "Qoraqarag‘ay smolasi, kedr",
    description: "Havo, yorug‘lik va kristall nafisligini eslatuvchi mashhur niche parfyumeriya asari.",
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Flora Gorgeous Gardenia",
    brand: "Gucci",
    gender: "Ayollar",
    category: "Ayollar atirlari",
    concentration: "Eau de Parfum",
    basePrice: 1380000,
    oldPrice: 1600000,
    discount: 14,
    rating: 4.7,
    volumes: ["30 ml", "50 ml", "100 ml"],
    defaultVolume: "50 ml",
    popular: false,
    bestseller: true,
    isNew: true,
    season: "Bahor va Yoz",
    occasion: "Kundalik kiyish, bahorgi sayrlar",
    topNotes: "Oq gardeniya, nok guli",
    heartNotes: "Yasemin, qizil rezavorlar",
    baseNotes: "Jigarrang shakar, pachuli",
    description: "Quvonchli gul notalari va shirin-mevali akkordlarga boy yorqin ayollar atiri.",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Eros Flame",
    brand: "Versace",
    gender: "Erkaklar",
    category: "Eau de Parfum",
    concentration: "Eau de Parfum",
    basePrice: 1090000,
    oldPrice: 1290000,
    discount: 16,
    rating: 4.8,
    volumes: ["50 ml", "100 ml"],
    defaultVolume: "100 ml",
    popular: true,
    bestseller: true,
    isNew: false,
    season: "Kuz va Qish",
    occasion: "Kechki sayr va faol kunlar",
    topNotes: "Chinotto sitrusi, limon, qora murch, bibariya",
    heartNotes: "Atirgul, geranium, murch",
    baseNotes: "Texas kedri, pachuli, tonka, vanil",
    description: "Issiq sitrus va yog‘och-ziravorli notalarning keskin kontrasti bilan ajralib turadigan atir.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Libre Intense",
    brand: "Yves Saint Laurent",
    gender: "Ayollar",
    category: "Original atirlar",
    concentration: "Eau de Parfum",
    basePrice: 1540000,
    oldPrice: null,
    discount: 0,
    rating: 4.9,
    volumes: ["30 ml", "50 ml", "100 ml"],
    defaultVolume: "50 ml",
    popular: true,
    bestseller: false,
    isNew: true,
    season: "Kuz va Qish",
    occasion: "Kechki tadbirlar va ofis",
    topNotes: "Mandarin, bergamot, fransuz lavandasi",
    heartNotes: "Apelsin guli, yasemin sambak, orxideya",
    baseNotes: "Madagaskar vanili, tonka loviyasi, vetiver",
    description: "Erkinlik va chuqur iliqlikni mujassam etgan nafis gul-qahraboli parfyum.",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Acqua di Giò Parfum",
    brand: "Giorgio Armani",
    gender: "Erkaklar",
    category: "Parfyum, Eau de Parfum va Eau de Toilette",
    concentration: "Parfyum",
    basePrice: 1460000,
    oldPrice: 1700000,
    discount: 14,
    rating: 4.8,
    volumes: ["50 ml", "75 ml", "100 ml"],
    defaultVolume: "75 ml",
    popular: false,
    bestseller: true,
    isNew: true,
    season: "Bahor va Yoz",
    occasion: "Kundalik kiyish, ish va sayohat",
    topNotes: "Bergamot, dengiz notalari, zanjabil",
    heartNotes: "Bibariya, mavrak, geranium",
    baseNotes: "Pachuli, tutatqi (ladan)",
    description: "Dengiz shabadasi va mineral tutatqining tiniq hamda bardavom uyg‘unligi.",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    name: "1 Million Royal",
    brand: "Paco Rabanne",
    gender: "Erkaklar",
    category: "Erkaklar atirlari",
    concentration: "Eau de Parfum",
    basePrice: 1180000,
    oldPrice: 1380000,
    discount: 14,
    rating: 4.7,
    volumes: ["50 ml", "100 ml"],
    defaultVolume: "100 ml",
    popular: false,
    bestseller: false,
    isNew: true,
    season: "Kuz va Qish",
    occasion: "Kechki tadbirlar va bayramlar",
    topNotes: "Kardamon, mandarin, bergamot",
    heartNotes: "Binafsha bargi, dolchin, lavanda",
    baseNotes: "Kedr yog‘ochi, benzoin, pachuli",
    description: "Hashamatli oltin flakonli, yog‘och-sharqona xarakterga ega dadil erkaklar ifori.",
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    name: "Good Girl Blush",
    brand: "Carolina Herrera",
    gender: "Ayollar",
    category: "Ayollar atirlari",
    concentration: "Eau de Parfum",
    basePrice: 1420000,
    oldPrice: 1650000,
    discount: 14,
    rating: 4.8,
    volumes: ["30 ml", "50 ml", "75 ml"],
    defaultVolume: "50 ml",
    popular: false,
    bestseller: true,
    isNew: false,
    season: "Bahor va Yoz",
    occasion: "Romantik uchrashuvlar va kundalik foydalanish",
    topNotes: "Bergamot, achchiq bodom",
    heartNotes: "Pion guli, ilang-ilang",
    baseNotes: "Vanil, kumarin",
    description: "Pion va ikki xil vanil notasi bilan boyitilgan nozik va jozibador ayollar atiri.",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Aventus",
    brand: "Creed",
    gender: "Erkaklar",
    category: "Niche parfyumeriya",
    concentration: "Eau de Parfum",
    basePrice: 3150000,
    oldPrice: null,
    discount: 0,
    rating: 5.0,
    volumes: ["50 ml", "100 ml"],
    defaultVolume: "100 ml",
    popular: true,
    bestseller: true,
    isNew: false,
    season: "Barcha mavsumlar",
    occasion: "Biznes uchrashuvlar va muhim voqealar",
    topNotes: "Qora smorodina, bergamot, olma, ananas",
    heartNotes: "Qayin daraxti, pachuli, quruq atirgul, yasemin",
    baseNotes: "Mushk, dub moxi, vanil, ambergris",
    description: "Mevali-tutunli va yog‘ochli akkordlari bilan mashhur klassik niche parfyumeriya.",
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    name: "Alexandria II",
    brand: "Xerjoff",
    gender: "Uniseks",
    category: "Niche parfyumeriya",
    concentration: "Parfyum",
    basePrice: 3400000,
    oldPrice: 3850000,
    discount: 12,
    rating: 4.9,
    volumes: ["50 ml", "100 ml"],
    defaultVolume: "50 ml",
    popular: false,
    bestseller: false,
    isNew: false,
    season: "Kuz va Qish",
    occasion: "Maxsus kechalar",
    topNotes: "Dolchin, pushti daraxt, lavanda, olma",
    heartNotes: "Kedr, vodiy liliyasi, atirgul",
    baseNotes: "Laos udi, sandal, qahrabo, vanil, mushk",
    description: "Sharqona hashamat va italyan parfyumeriya san’atining boy uniseks talqini.",
    image: "https://images.unsplash.com/photo-1608528577891-eb055944f2e7?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 13,
    name: "Khamrah Qahwa",
    brand: "Lattafa",
    gender: "Uniseks",
    category: "Atir moylari",
    concentration: "Eau de Parfum",
    basePrice: 460000,
    oldPrice: 550000,
    discount: 16,
    rating: 4.8,
    volumes: ["50 ml", "100 ml"],
    defaultVolume: "100 ml",
    popular: true,
    bestseller: true,
    isNew: true,
    season: "Kuz va Qish",
    occasion: "Salqin kunlar va kechki hordiq",
    topNotes: "Zanjabil, dolchin, kardamon",
    heartNotes: "Praline, oq gullar, shakarlangan mevalar",
    baseNotes: "Qovurilgan qahva, tonka loviyasi, benzoin, mushk",
    description: "Ziravor, qahva va shirin-qahraboli notalarga boy mashhur sharqona atir.",
    image: "https://images.unsplash.com/photo-1619994403073-2cec844b9e63?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 14,
    name: "Goddess Eau de Parfum",
    brand: "Burberry",
    gender: "Ayollar",
    category: "Atir sovg‘a to‘plamlari",
    concentration: "Eau de Parfum",
    basePrice: 1490000,
    oldPrice: 1750000,
    discount: 15,
    rating: 4.7,
    volumes: ["30 ml", "50 ml", "100 ml"],
    defaultVolume: "50 ml",
    popular: false,
    bestseller: false,
    isNew: true,
    season: "Kuz va Bahor",
    occasion: "Sovg‘a sifatida va kundalik kiyish",
    topNotes: "Vanil damlamasi, kakao, lavanda",
    heartNotes: "Vanil ikrasi",
    baseNotes: "Vanil absolyuti",
    description: "Uch xil vanil notasi va yengil lavanda bilan boyitilgan nafis ayollar atiri.",
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 15,
    name: "Devotion Mini & Body Mist Set",
    brand: "Dolce & Gabbana",
    gender: "Ayollar",
    category: "Body mist",
    concentration: "Body Mist / Mini",
    basePrice: 690000,
    oldPrice: 820000,
    discount: 16,
    rating: 4.6,
    volumes: ["30 ml", "50 ml"],
    defaultVolume: "30 ml",
    popular: false,
    bestseller: false,
    isNew: true,
    season: "Bahor va Yoz",
    occasion: "Kun davomida tazelik berish va sayohat",
    topNotes: "Shakarlangan limon",
    heartNotes: "Apelsin guli",
    baseNotes: "Vanil",
    description: "Yengil va ko‘tarinki kayfiyat bag‘ishlovchi sitrus-vanilli mini va body mist formati.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 16,
    name: "Le Male Elixir",
    brand: "Jean Paul Gaultier",
    gender: "Erkaklar",
    category: "Tester atirlar",
    concentration: "Parfyum",
    basePrice: 1240000,
    oldPrice: 1450000,
    discount: 14,
    rating: 4.8,
    volumes: ["75 ml", "100 ml"],
    defaultVolume: "100 ml",
    popular: false,
    bestseller: true,
    isNew: false,
    season: "Kuz va Qish",
    occasion: "Kechki uchrashuvlar",
    topNotes: "Lavanda, yalpiz",
    heartNotes: "Asal, benzoin",
    baseNotes: "Tonka loviyasi, tamaki, asal",
    description: "Asal, lavanda va tonka loviyasining iliq hamda jozibador kombinatsiyasi.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80"
  }
];

// Mijozlar sharhlari
const REVIEWS = [
  {
    name: "Aziza Karimova",
    perfume: "Coco Mademoiselle — 50 ml",
    rating: "★★★★★",
    text: "Ifori nihoyatda nafis va kun davomida terida chiroyli ochiladi. Qadoqlanishi ham juda puxta va didli."
  },
  {
    name: "Sardorbek Rustamov",
    perfume: "Sauvage Elixir — 75 ml",
    rating: "★★★★★",
    text: "Kechki tadbirlar uchun eng sevimli atirimga aylandi. Filtr va hajm tanlash funksiyasi saytda juda qulay ishlaydi."
  },
  {
    name: "Madina Tosheva",
    perfume: "Baccarat Rouge 540 — 75 ml",
    rating: "★★★★★",
    text: "Niche kolleksiyadagi eng o‘ziga xos ifor. Sayt dizayni xuddi haqiqiy hashamatli butikdek taassurot qoldiradi."
  }
];

// FAQ savol-javoblar
const FAQ_ITEMS = [
  {
    q: "Atir hajmini qanday tanlash mumkin?",
    a: "Har bir atir kartochkasidagi «Batafsil» tugmasini bosib, 30 ml, 50 ml, 75 ml yoki 100 ml hajmlardan birini tanlashingiz mumkin. Narx tanlangan hajmga qarab avtomatik hisoblanadi."
  },
  {
    q: "Buyurtma va to‘lov qanday tartibda ishlaydi?",
    a: "Ushbu veb-sayt demo rejimida ishlaydi. Savatchaga mahsulot qo‘shib, buyurtma formasini to‘ldirganingizda buyurtma brauzeringizdagi LocalStorage xotirasida saqlanadi; haqiqiy pul yechilmaydi."
  },
  {
    q: "Yetkazib berish qancha vaqt oladi?",
    a: "Namoyish tartibida Toshkent shahri bo‘ylab 1-3 soat ichida, viloyatlarga esa 1-3 ish kuni davomida yetkazib berish ko‘zda tutilgan."
  },
  {
    q: "Sevimlilar va savatcha saqlanib qoladimi?",
    a: "Ha, savatcha, sevimlilar ro‘yxati, tungi/kunduzgi rejim va rasmiylashtirilgan demo buyurtmalar LocalStorage orqali saqlanadi."
  }
];

// Ilova holati
const appState = {
  cart: JSON.parse(localStorage.getItem("maisondor_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("maisondor_wishlist")) || [],
  orders: JSON.parse(localStorage.getItem("maisondor_orders")) || [],
  theme: localStorage.getItem("maisondor_theme") || "light",
  slideIndex: 0,
  search: "",
  brand: "all",
  gender: "all",
  category: "all",
  volume: "all",
  sort: "featured",
  discountOnly: false,
  visibleLimit: 8
};

// Narxni formatlash
function formatUZS(value) {
  return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

// Hajm bo'yicha narxni hisoblash
function getPriceByVolume(basePrice, volume) {
  const factors = {
    "30 ml": 0.72,
    "50 ml": 1,
    "75 ml": 1.28,
    "100 ml": 1.52
  };
  const factor = factors[volume] || 1;
  return Math.round((basePrice * factor) / 1000) * 1000;
}

// LocalStorage ga saqlash
function persistState() {
  localStorage.setItem("maisondor_cart", JSON.stringify(appState.cart));
  localStorage.setItem("maisondor_wishlist", JSON.stringify(appState.wishlist));
  localStorage.setItem("maisondor_orders", JSON.stringify(appState.orders));
}

// Toast bildirishnoma
function showToast(msg) {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = "toast-item";
  el.textContent = msg;
  stack.appendChild(el);

  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(-14px)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2700);
}

// Yulduzlar qatori
function renderStars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full)) + ` (${rating})`;
}

// Atir kartochkasi shabloni
function buildPerfumeCard(item) {
  const isSaved = appState.wishlist.includes(item.id);
  const priceForDefaultVol = getPriceByVolume(item.basePrice, item.defaultVolume);
  const oldPriceForDefaultVol = item.oldPrice ? getPriceByVolume(item.oldPrice, item.defaultVolume) : null;

  return `
    <article class="perfume-card" data-id="${item.id}">
      <div class="perfume-img-box">
        <div class="perfume-badges">
          ${item.discount > 0 ? `<span class="p-tag p-tag-sale">-${item.discount}%</span>` : ""}
          ${item.isNew ? `<span class="p-tag p-tag-new">Yangi</span>` : ""}
        </div>

        <button
          type="button"
          class="wish-toggle ${isSaved ? "saved" : ""}"
          data-action="wish"
          data-id="${item.id}"
          title="Sevimlilarga qo‘shish"
          aria-label="Sevimlilarga qo‘shish"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        <img
          src="${item.image}"
          alt="${item.brand} ${item.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${LUX_FALLBACK_IMG}';"
        />
      </div>

      <div class="perfume-content">
        <div class="perfume-meta-top">
          <span>${item.brand}</span>
          <span>${item.gender}</span>
        </div>
        <h3 class="perfume-title">${item.name}</h3>
        <p class="perfume-sub">${item.category} • ${item.volumes.join(", ")}</p>
        <div class="perfume-rating">${renderStars(item.rating)}</div>

        <div class="perfume-price-wrap">
          ${oldPriceForDefaultVol ? `<span class="price-strike">${formatUZS(oldPriceForDefaultVol)}</span>` : ""}
          <span class="price-now">${formatUZS(priceForDefaultVol)} <small style="font-weight:500;font-size:0.78rem;">(${item.defaultVolume})</small></span>
        </div>

        <div class="perfume-btns">
          <button
            type="button"
            class="btn btn-gold btn-sm"
            data-action="add-cart"
            data-id="${item.id}"
            data-volume="${item.defaultVolume}"
          >
            Savatchaga
          </button>
          <button
            type="button"
            class="btn btn-outline-gold btn-sm"
            data-action="detail"
            data-id="${item.id}"
          >
            Batafsil
          </button>
        </div>
      </div>
    </article>
  `;
}

// Kategoriyalar va selectlarni chizish
function renderCategoriesUI() {
  const grid = document.getElementById("categoriesGrid");
  const catSelect = document.getElementById("filterCategory");
  const footerCats = document.getElementById("footerCategoriesList");

  grid.innerHTML = CATEGORIES.map((cat) => {
    const count = PERFUMES.filter((p) => p.category === cat).length;
    const activeClass = appState.category === cat ? "active" : "";
    return `
      <button type="button" class="cat-tile ${activeClass}" data-cat-value="${cat}">
        <strong>${cat}</strong>
        <span>${count} ta mahsulot</span>
      </button>
    `;
  }).join("");

  if (catSelect.options.length === 1) {
    CATEGORIES.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      catSelect.appendChild(opt);
    });
  }

  footerCats.innerHTML = CATEGORIES.slice(0, 6)
    .map((cat) => `<li><a href="#catalog" data-footer-cat="${cat}">${cat}</a></li>`)
    .join("");
}

// Brendlar bo'limini chizish
function renderBrandsUI() {
  const grid = document.getElementById("brandsGrid");
  const brandSelect = document.getElementById("filterBrand");
  const clearBtn = document.getElementById("clearBrandBtn");

  clearBtn.classList.toggle("hidden", appState.brand === "all");

  grid.innerHTML = BRANDS.map((b) => {
    const count = PERFUMES.filter((p) => p.brand === b.name).length;
    const isActive = appState.brand === b.name ? "active" : "";
    return `
      <button type="button" class="brand-card ${isActive}" data-brand-value="${b.name}">
        <div class="brand-thumb">
          <img src="${b.image}" alt="${b.name}" loading="lazy" onerror="this.onerror=null;this.src='${LUX_FALLBACK_IMG}';" />
        </div>
        <div class="brand-card-body">
          <h3>${b.name}</h3>
          <span>${b.country} • ${count} ta atir</span>
        </div>
      </button>
    `;
  }).join("");

  if (brandSelect.options.length === 1) {
    BRANDS.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b.name;
      opt.textContent = b.name;
      brandSelect.appendChild(opt);
    });
  }
}

// Mashhur, Yangi va Eng ko'p sotilgan bo'limlar
function renderCuratedSections() {
  document.getElementById("popularGrid").innerHTML = PERFUMES
    .filter((p) => p.popular)
    .slice(0, 4)
    .map(buildPerfumeCard)
    .join("");

  document.getElementById("newCollectionsGrid").innerHTML = PERFUMES
    .filter((p) => p.isNew)
    .slice(0, 4)
    .map(buildPerfumeCard)
    .join("");

  document.getElementById("bestsellersGrid").innerHTML = PERFUMES
    .filter((p) => p.bestseller)
    .slice(0, 4)
    .map(buildPerfumeCard)
    .join("");
}

// Filtrlash va saralash
function computeFilteredPerfumes() {
  let list = [...PERFUMES];

  if (appState.search.trim() !== "") {
    const q = appState.search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.topNotes.toLowerCase().includes(q) ||
        p.heartNotes.toLowerCase().includes(q) ||
        p.baseNotes.toLowerCase().includes(q) ||
        p.volumes.some((v) => v.toLowerCase().includes(q))
    );
  }

  if (appState.brand !== "all") {
    list = list.filter((p) => p.brand === appState.brand);
  }

  if (appState.gender !== "all") {
    list = list.filter((p) => p.gender === appState.gender);
  }

  if (appState.category !== "all") {
    list = list.filter((p) => p.category === appState.category);
  }

  if (appState.volume !== "all") {
    list = list.filter((p) => p.volumes.includes(appState.volume));
  }

  if (appState.discountOnly) {
    list = list.filter((p) => p.discount > 0);
  }

  switch (appState.sort) {
    case "price-asc":
      list.sort((a, b) => getPriceByVolume(a.basePrice, a.defaultVolume) - getPriceByVolume(b.basePrice, b.defaultVolume));
      break;
    case "price-desc":
      list.sort((a, b) => getPriceByVolume(b.basePrice, b.defaultVolume) - getPriceByVolume(a.basePrice, a.defaultVolume));
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "discount-desc":
      list.sort((a, b) => b.discount - a.discount);
      break;
    default:
      break;
  }

  return list;
}

// Katalog ro'yxatini chizish
function renderCatalogGrid() {
  const grid = document.getElementById("catalogGrid");
  const emptyBox = document.getElementById("catalogEmpty");
  const loadMoreBox = document.getElementById("loadMoreContainer");
  const countLabel = document.getElementById("catalogResultsCount");

  const filtered = computeFilteredPerfumes();
  countLabel.textContent = `${filtered.length} ta atir topildi`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyBox.classList.remove("hidden");
    loadMoreBox.classList.add("hidden");
    return;
  }

  emptyBox.classList.add("hidden");
  const slice = filtered.slice(0, appState.visibleLimit);
  grid.innerHTML = slice.map(buildPerfumeCard).join("");

  loadMoreBox.classList.toggle("hidden", filtered.length <= appState.visibleLimit);
}

// Sharhlar va FAQ chizish
function renderReviewsAndFAQ() {
  document.getElementById("reviewsGrid").innerHTML = REVIEWS.map(
    (r) => `
      <article class="review-card">
        <div class="review-stars">${r.rating}</div>
        <p class="review-text">“${r.text}”</p>
        <div class="review-author">${r.name} — <span>${r.perfume}</span></div>
      </article>
    `
  ).join("");

  document.getElementById("faqList").innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-trigger" data-faq-toggle="${idx}">
          <span>${item.q}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-panel">${item.a}</div>
      </div>
    `
  ).join("");
}

// Savatcha hisob-kitobi va UI
function renderCartDrawer() {
  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");

  let totalQty = 0;
  let subtotal = 0;
  let savedDiscount = 0;

  appState.cart.forEach((entry) => {
    const product = PERFUMES.find((p) => p.id === entry.productId);
    if (!product) return;

    const unitPrice = getPriceByVolume(product.basePrice, entry.volume);
    const oldUnit = product.oldPrice ? getPriceByVolume(product.oldPrice, entry.volume) : unitPrice;

    totalQty += entry.qty;
    subtotal += unitPrice * entry.qty;
    if (oldUnit > unitPrice) {
      savedDiscount += (oldUnit - unitPrice) * entry.qty;
    }
  });

  const delivery = appState.cart.length > 0 ? DELIVERY_PRICE : 0;
  const grandTotal = subtotal + delivery;

  document.getElementById("cartBadge").textContent = totalQty;
  document.getElementById("cartDrawerTitleCount").textContent = `(${totalQty})`;
  document.getElementById("cartItemsQty").textContent = `${totalQty} dona`;
  document.getElementById("cartSavedDiscount").textContent = formatUZS(savedDiscount);
  document.getElementById("cartDeliveryFee").textContent = formatUZS(delivery);
  document.getElementById("cartGrandTotal").textContent = formatUZS(grandTotal);

  if (appState.cart.length === 0) {
    body.innerHTML = `
      <div class="empty-box">
        <h4>Savatchangiz bo‘sh</h4>
        <p>Sevimli atirlaringizni savatchaga qo‘shing.</p>
      </div>
    `;
    footer.classList.add("hidden");
    return;
  }

  footer.classList.remove("hidden");
  body.innerHTML = appState.cart
    .map((entry) => {
      const product = PERFUMES.find((p) => p.id === entry.productId);
      if (!product) return "";
      const unitPrice = getPriceByVolume(product.basePrice, entry.volume);

      return `
        <div class="drawer-card-item">
          <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${LUX_FALLBACK_IMG}';" />
          <div class="drawer-item-info">
            <div class="drawer-item-title">${product.brand} — ${product.name}</div>
            <div class="drawer-item-vol">Hajmi: ${entry.volume}</div>
            <div class="drawer-item-price">${formatUZS(unitPrice * entry.qty)}</div>
            <div class="drawer-item-bar">
              <div class="qty-stepper">
                <button type="button" data-cart-op="dec" data-key="${entry.key}">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-cart-op="inc" data-key="${entry.key}">+</button>
              </div>
              <button type="button" class="remove-btn" data-cart-op="del" data-key="${entry.key}">O‘chirish</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// Sevimlilar UI
function renderWishlistDrawer() {
  document.getElementById("wishlistBadge").textContent = appState.wishlist.length;
  const body = document.getElementById("wishlistBody");

  if (appState.wishlist.length === 0) {
    body.innerHTML = `
      <div class="empty-box">
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Atir kartochkasidagi yurakcha tugmasini bosib saqlang.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = appState.wishlist
    .map((id) => {
      const p = PERFUMES.find((item) => item.id === id);
      if (!p) return "";
      const price = getPriceByVolume(p.basePrice, p.defaultVolume);

      return `
        <div class="drawer-card-item">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${LUX_FALLBACK_IMG}';" />
          <div class="drawer-item-info">
            <div class="drawer-item-title">${p.brand} — ${p.name}</div>
            <div class="drawer-item-vol">${p.gender} • ${p.defaultVolume}</div>
            <div class="drawer-item-price">${formatUZS(price)}</div>
            <div class="drawer-item-bar">
              <button type="button" class="btn btn-gold btn-sm" data-action="add-cart" data-id="${p.id}" data-volume="${p.defaultVolume}">Savatchaga</button>
              <button type="button" class="remove-btn" data-action="wish" data-id="${p.id}">Olib tashlash</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// Savatchaga qo'shish
function addPerfumeToCart(productId, volume) {
  const product = PERFUMES.find((p) => p.id === productId);
  if (!product) return;

  const chosenVol = volume || product.defaultVolume;
  const key = `${productId}_${chosenVol}`;
  const found = appState.cart.find((item) => item.key === key);

  if (found) {
    found.qty += 1;
  } else {
    appState.cart.push({ key, productId, volume: chosenVol, qty: 1 });
  }

  persistState();
  renderCartDrawer();
  showToast(`${product.brand} ${product.name} (${chosenVol}) savatchaga qo‘shildi`);
}

// Sevimlilarga qo'shish / o'chirish
function toggleWishItem(productId) {
  const product = PERFUMES.find((p) => p.id === productId);
  if (!product) return;

  const idx = appState.wishlist.indexOf(productId);
  if (idx > -1) {
    appState.wishlist.splice(idx, 1);
    showToast(`${product.name} sevimlilardan olib tashlandi`);
  } else {
    appState.wishlist.push(productId);
    showToast(`${product.name} sevimlilarga qo‘shildi`);
  }

  persistState();
  renderWishlistDrawer();
  renderCuratedSections();
  renderCatalogGrid();
}

// Batafsil modalni ochish va hajm tanlash
function openDetailModal(productId) {
  const product = PERFUMES.find((p) => p.id === productId);
  if (!product) return;

  let activeVol = product.defaultVolume;
  const container = document.getElementById("detailModalBody");

  function drawModal() {
    const currentPrice = getPriceByVolume(product.basePrice, activeVol);
    container.innerHTML = `
      <div class="detail-layout">
        <div class="detail-photo">
          <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${LUX_FALLBACK_IMG}';" />
        </div>
        <div>
          <span class="section-label">${product.brand} • ${product.gender}</span>
          <h2 style="margin-bottom:6px;">${product.name}</h2>
          <div class="perfume-rating">${renderStars(product.rating)}</div>
          <p style="color:var(--text-muted);font-size:0.94rem;">${product.description}</p>

          <div style="margin-top:14px;">
            <strong style="font-size:0.86rem;">Hajmni tanlang:</strong>
            <div class="volume-selector" id="modalVolumeChips">
              ${product.volumes
                .map(
                  (v) => `<button type="button" class="vol-chip ${v === activeVol ? "active" : ""}" data-pick-vol="${v}">${v}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="notes-box">
            <p><strong>Yuqori notalar:</strong> ${product.topNotes}</p>
            <p><strong>O‘rta notalar:</strong> ${product.heartNotes}</p>
            <p><strong>Asosiy notalar:</strong> ${product.baseNotes}</p>
          </div>

          <div class="specs-list">
            <p><strong>Turi:</strong> ${product.concentration} (${product.category})</p>
            <p><strong>Mavsumga mosligi:</strong> ${product.season}</p>
            <p><strong>Qaysi vaziyatlarda mos:</strong> ${product.occasion}</p>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <strong style="font-size:1.35rem;" class="gold-text">${formatUZS(currentPrice)}</strong>
            <button type="button" class="btn btn-gold" id="modalAddToCartBtn">Savatchaga qo‘shish</button>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-pick-vol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVol = btn.getAttribute("data-pick-vol");
        drawModal();
      });
    });

    container.querySelector("#modalAddToCartBtn").addEventListener("click", () => {
      addPerfumeToCart(product.id, activeVol);
    });
  }

  drawModal();
  openOverlay("detailModal");
}

// Checkout modalni ochish
function openCheckoutModal() {
  if (appState.cart.length === 0) {
    showToast("Avval savatchaga mahsulot qo‘shing");
    return;
  }

  closeOverlay("cartDrawer");

  const listBox = document.getElementById("checkoutItemsBox");
  let subtotal = 0;

  listBox.innerHTML = appState.cart
    .map((entry) => {
      const p = PERFUMES.find((item) => item.id === entry.productId);
      if (!p) return "";
      const lineTotal = getPriceByVolume(p.basePrice, entry.volume) * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="checkout-row">
          <span>${p.brand} ${p.name} (${entry.volume}) × ${entry.qty}</span>
          <strong>${formatUZS(lineTotal)}</strong>
        </div>
      `;
    })
    .join("");

  document.getElementById("checkoutSubtotal").textContent = formatUZS(subtotal);
  document.getElementById("checkoutDelivery").textContent = formatUZS(DELIVERY_PRICE);
  document.getElementById("checkoutTotal").textContent = formatUZS(subtotal + DELIVERY_PRICE);

  openOverlay("checkoutModal");
}

// Drawer va Modal ochish/yopish
function openOverlay(id) {
  const el = document.getElementById(id);
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
}

// Tema qo'llash
function applyColorTheme(theme) {
  const dark = theme === "dark";
  document.body.classList.toggle("dark-theme", dark);
  document.getElementById("iconMoon").classList.toggle("hidden", dark);
  document.getElementById("iconSun").classList.toggle("hidden", !dark);
  localStorage.setItem("maisondor_theme", theme);
}

// Hero Slider boshqaruvi
function updateSliderPosition() {
  const total = document.querySelectorAll(".hero-slide").length;
  if (appState.slideIndex < 0) appState.slideIndex = total - 1;
  if (appState.slideIndex >= total) appState.slideIndex = 0;

  document.getElementById("heroSlidesTrack").style.transform = `translateX(-${appState.slideIndex * 100}%)`;
  document.querySelectorAll(".slider-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === appState.slideIndex);
  });
}

// Filtr inputlarini sinxronlash
function syncFilters() {
  document.getElementById("navbarSearchInput").value = appState.search;
  document.getElementById("catalogSearch").value = appState.search;
  document.getElementById("filterBrand").value = appState.brand;
  document.getElementById("filterGender").value = appState.gender;
  document.getElementById("filterCategory").value = appState.category;
  document.getElementById("filterVolume").value = appState.volume;
  document.getElementById("sortCatalog").value = appState.sort;
  document.getElementById("onlyDiscountCheck").checked = appState.discountOnly;

  renderCategoriesUI();
  renderBrandsUI();
  renderCatalogGrid();
}

// Barcha hodisalarni ulash
function bindEvents() {
  // Tema
  document.getElementById("themeBtn").addEventListener("click", () => {
    appState.theme = appState.theme === "light" ? "dark" : "light";
    applyColorTheme(appState.theme);
  });

  // Mobil menyu
  const navMenu = document.getElementById("navMenu");
  document.getElementById("mobileMenuToggle").addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navMenu.classList.remove("open"));
  });

  // Navbar filtr havolalari
  document.querySelectorAll("[data-nav-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const rule = link.getAttribute("data-nav-filter");
      appState.brand = "all";
      appState.gender = "all";
      appState.category = "all";
      appState.discountOnly = false;

      if (rule === "sale") {
        appState.discountOnly = true;
      } else if (rule.startsWith("gender:")) {
        appState.gender = rule.split(":")[1];
      }

      appState.visibleLimit = 8;
      syncFilters();
    });
  });

  // Qidiruv paneli
  const searchDrawer = document.getElementById("searchDrawer");
  document.getElementById("searchToggleBtn").addEventListener("click", () => {
    searchDrawer.classList.toggle("open");
    if (searchDrawer.classList.contains("open")) {
      document.getElementById("navbarSearchInput").focus();
    }
  });

  const onSearchChange = (val) => {
    appState.search = val;
    appState.visibleLimit = 8;
    syncFilters();
  };

  document.getElementById("navbarSearchInput").addEventListener("input", (e) => onSearchChange(e.target.value));
  document.getElementById("catalogSearch").addEventListener("input", (e) => onSearchChange(e.target.value));
  document.getElementById("clearNavbarSearch").addEventListener("click", () => onSearchChange(""));

  // Slider tugmalari
  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    appState.slideIndex -= 1;
    updateSliderPosition();
  });

  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    appState.slideIndex += 1;
    updateSliderPosition();
  });

  document.getElementById("heroSpecialBtn").addEventListener("click", () => {
    appState.discountOnly = true;
    appState.visibleLimit = 8;
    syncFilters();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll("[data-hero-cat]").forEach((el) => {
    el.addEventListener("click", () => {
      appState.category = el.getAttribute("data-hero-cat");
      appState.visibleLimit = 8;
      syncFilters();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Kategoriyalar bosilganda
  document.getElementById("categoriesGrid").addEventListener("click", (e) => {
    const tile = e.target.closest("[data-cat-value]");
    if (!tile) return;
    const val = tile.getAttribute("data-cat-value");
    appState.category = appState.category === val ? "all" : val;
    appState.visibleLimit = 8;
    syncFilters();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  document.body.addEventListener("click", (e) => {
    const fCat = e.target.closest("[data-footer-cat]");
    if (fCat) {
      appState.category = fCat.getAttribute("data-footer-cat");
      appState.visibleLimit = 8;
      syncFilters();
    }
  });

  // Brendlar bosilganda
  document.getElementById("brandsGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-brand-value]");
    if (!card) return;
    const val = card.getAttribute("data-brand-value");
    appState.brand = appState.brand === val ? "all" : val;
    appState.visibleLimit = 8;
    syncFilters();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("clearBrandBtn").addEventListener("click", () => {
    appState.brand = "all";
    syncFilters();
  });

  // Select va Checkbox filtrlar
  document.getElementById("filterBrand").addEventListener("change", (e) => {
    appState.brand = e.target.value;
    appState.visibleLimit = 8;
    syncFilters();
  });

  document.getElementById("filterGender").addEventListener("change", (e) => {
    appState.gender = e.target.value;
    appState.visibleLimit = 8;
    syncFilters();
  });

  document.getElementById("filterCategory").addEventListener("change", (e) => {
    appState.category = e.target.value;
    appState.visibleLimit = 8;
    syncFilters();
  });

  document.getElementById("filterVolume").addEventListener("change", (e) => {
    appState.volume = e.target.value;
    appState.visibleLimit = 8;
    renderCatalogGrid();
  });

  document.getElementById("sortCatalog").addEventListener("change", (e) => {
    appState.sort = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById("onlyDiscountCheck").addEventListener("change", (e) => {
    appState.discountOnly = e.target.checked;
    appState.visibleLimit = 8;
    renderCatalogGrid();
  });

  const resetFilters = () => {
    appState.search = "";
    appState.brand = "all";
    appState.gender = "all";
    appState.category = "all";
    appState.volume = "all";
    appState.sort = "featured";
    appState.discountOnly = false;
    appState.visibleLimit = 8;
    syncFilters();
  };

  document.getElementById("resetCatFilterBtn").addEventListener("click", resetFilters);
  document.getElementById("resetAllFiltersBtn").addEventListener("click", resetFilters);
  document.getElementById("emptyCatalogResetBtn").addEventListener("click", resetFilters);

  // Load More
  document.getElementById("loadMoreBtn").addEventListener("click", () => {
    appState.visibleLimit += 4;
    renderCatalogGrid();
  });

  // FAQ akkordeon
  document.getElementById("faqList").addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-toggle]");
    if (!trigger) return;
    const item = trigger.closest(".faq-item");
    item.classList.toggle("open");
  });

  // Drawer va Modal tugmalari
  document.getElementById("openCartBtn").addEventListener("click", () => openOverlay("cartDrawer"));
  document.getElementById("openWishlistBtn").addEventListener("click", () => openOverlay("wishlistDrawer"));
  document.getElementById("openCheckoutBtn").addEventListener("click", openCheckoutModal);

  document.querySelectorAll("[data-close-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => closeOverlay(btn.getAttribute("data-close-drawer")));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeOverlay(btn.getAttribute("data-close-modal")));
  });

  // Delegatsiya: Mahsulot va Savatcha tugmalari
  document.body.addEventListener("click", (e) => {
    const act = e.target.closest("[data-action]");
    if (act) {
      const actionType = act.getAttribute("data-action");
      const id = Number(act.getAttribute("data-id"));
      const vol = act.getAttribute("data-volume");

      if (actionType === "add-cart") addPerfumeToCart(id, vol);
      if (actionType === "wish") toggleWishItem(id);
      if (actionType === "detail") openDetailModal(id);
      return;
    }

    const cartOp = e.target.closest("[data-cart-op]");
    if (cartOp) {
      const op = cartOp.getAttribute("data-cart-op");
      const key = cartOp.getAttribute("data-key");
      const idx = appState.cart.findIndex((i) => i.key === key);

      if (idx > -1) {
        if (op === "inc") appState.cart[idx].qty += 1;
        if (op === "dec") {
          if (appState.cart[idx].qty > 1) appState.cart[idx].qty -= 1;
          else appState.cart.splice(idx, 1);
        }
        if (op === "del") appState.cart.splice(idx, 1);
        persistState();
        renderCartDrawer();
      }
    }
  });

  // Buyurtmani tasdiqlash
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("orderFullName").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const address = document.getElementById("orderAddress").value.trim();
    const note = document.getElementById("orderNote").value.trim();

    if (!fullName || !phone || !address) {
      showToast("Iltimos, barcha majburiy maydonlarni to‘ldiring");
      return;
    }

    const subtotal = appState.cart.reduce((sum, entry) => {
      const p = PERFUMES.find((item) => item.id === entry.productId);
      return p ? sum + getPriceByVolume(p.basePrice, entry.volume) * entry.qty : sum;
    }, 0);

    const totalWithDelivery = subtotal + DELIVERY_PRICE;
    const orderNumber = "MD-" + Math.floor(100000 + Math.random() * 900000);

    appState.orders.unshift({
      orderNumber,
      customer: { fullName, phone, address, note },
      items: [...appState.cart],
      deliveryPrice: DELIVERY_PRICE,
      total: totalWithDelivery,
      date: new Date().toLocaleString("uz-UZ"),
      demo: true
    });

    appState.cart = [];
    persistState();
    renderCartDrawer();

    e.target.reset();
    closeOverlay("checkoutModal");

    document.getElementById("successSummaryText").innerHTML = `
      Hurmatli <strong>${fullName}</strong>, <strong>#${orderNumber}</strong> raqamli buyurtmangiz muvaffaqiyatli rasmiylashtirildi.<br>
      Umumiy summa (yetkazib berish bilan): <strong>${formatUZS(totalWithDelivery)}</strong>.<br>
      Manzil: ${address}
    `;

    openOverlay("successModal");
  });

  // Scroll to top
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Slider nuqtalarini yaratish
function initSliderDots() {
  const dotsWrap = document.getElementById("sliderDots");
  const count = document.querySelectorAll(".hero-slide").length;
  dotsWrap.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `slider-dot ${i === 0 ? "active" : ""}`;
    btn.setAttribute("aria-label", `Slayd ${i + 1}`);
    btn.addEventListener("click", () => {
      appState.slideIndex = i;
      updateSliderPosition();
    });
    dotsWrap.appendChild(btn);
  }
}

// Boshlang'ich ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
  applyColorTheme(appState.theme);
  initSliderDots();
  renderCategoriesUI();
  renderBrandsUI();
  renderCuratedSections();
  renderCatalogGrid();
  renderReviewsAndFAQ();
  renderCartDrawer();
  renderWishlistDrawer();
  bindEvents();

  setTimeout(() => {
    const loader = document.getElementById("pageLoader");
    loader.classList.add("done");
    loader.setAttribute("aria-hidden", "true");
  }, 450);
});