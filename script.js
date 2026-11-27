/* =========================================================
   1. BARCHA 16 TA KATEGORIYA VA MAHSULOTLAR BAZASI
========================================================= */
const CATEGORIES = [
  "Barchasi",
  "Erkaklar futbolkalari (T-shirts)",
  "Ko‘ylaklar (Shirts)",
  "Shimlar (Pants)",
  "Jinsilar (Jeans)",
  "Klassik kostyumlar",
  "Kurtkalar va paltolar",
  "Hudilar va sviterlar",
  "Sport kiyimlari",
  "Oyoq kiyimlari (Shoes)",
  "Krossovkalar",
  "Soatlar",
  "Sumkalar va hamyonlar",
  "Kamarlar",
  "Ko‘zoynaklar",
  "Atirlar va parfyumeriya",
  "Aksessuarlar"
];

const PRODUCTS = [
  // 1. Erkaklar futbolkalari (T-shirts)
  {
    id: 1,
    name: "Aurelius Supima Cotton Qora Futbolka",
    category: "Erkaklar futbolkalari (T-shirts)",
    price: 240000,
    oldPrice: 310000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "100% yuqori navli Supima paxtasidan tikilgan, tanaga mukammal o‘tiradigan va rangini yo‘qotmaydigan premium qora futbolka."
  },
  {
    id: 2,
    name: "Minimalist Oq Mercerized Polo Futbolka",
    category: "Erkaklar futbolkalari (T-shirts)",
    price: 290000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80",
    description: "Ipakdek mayin merserizatsiyalangan mato va yoqa qismidagi nozik oltin chiziq bilan bezatilgan zamonaviy polo."
  },

  // 2. Ko‘ylaklar (Shirts)
  {
    id: 3,
    name: "Milano Slim-Fit Oq Klassik Ko‘ylak",
    category: "Ko‘ylaklar (Shirts)",
    price: 420000,
    oldPrice: 520000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    description: "Ishbilarmonlik uchrashuvlari va tantanali marosimlar uchun g‘ijimlanmaydigan Misr paxtasidan tikilgan oq ko‘ylak."
  },
  {
    id: 4,
    name: "Zig‘ir (Linen) Qora Yozgi Ko‘ylak",
    category: "Ko‘ylaklar (Shirts)",
    price: 390000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    description: "Tabiiy nafas oluvchi zig‘ir matosidan tayyorlangan, erkin va zamonaviy uslubdagi qora ko‘ylak."
  },

  // 3. Shimlar (Pants)
  {
    id: 5,
    name: "Torino Klassik Jun Aralash Shim",
    category: "Shimlar (Pants)",
    price: 540000,
    oldPrice: 650000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    description: "Italiya uslubidagi aniq bichim, kun davomida qulaylik beruvchi elastik belbog‘li klassik shim."
  },
  {
    id: 6,
    name: "Smart-Casual Qora Chino Shim",
    category: "Shimlar (Pants)",
    price: 450000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
    description: "Ham ko‘ylak, ham futbolka bilan uyg‘unlashadigan zich va yumshoq paxtali chino shim."
  },

  // 4. Jinsilar (Jeans)
  {
    id: 7,
    name: "Selvedge Raw Denim To‘q Ko‘k Jinsi",
    category: "Jinsilar (Jeans)",
    price: 580000,
    oldPrice: 700000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    description: "Yapon denim texnologiyasi asosida tayyorlangan, mustahkam chokli va uzoq yillar xizmat qiluvchi jinsi."
  },
  {
    id: 8,
    name: "Obsidian Qora Tapered-Fit Jinsi",
    category: "Jinsilar (Jeans)",
    price: 520000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=800&q=80",
    description: "Chuqur qora rangdagi zamonaviy toraytirilgan bichimli kundalik jinsi shim."
  },

  // 5. Klassik kostyumlar
  {
    id: 9,
    name: "Imperial Qora Uchlik (Trio) Kostyum",
    category: "Klassik kostyumlar",
    price: 2450000,
    oldPrice: 3100000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    description: "100% merinos junidan tikilgan pidjak, nimcha va shimdan iborat eksklyuziv erkaklar kostyumi."
  },
  {
    id: 10,
    name: "Royal Graphite Ikki Tugmali Kostyum",
    category: "Klassik kostyumlar",
    price: 2150000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    description: "Zamonaviy biznes yetakchilari uchun yaratilgan, yengil va nafas oluvchi matoli grafit kostyum."
  },

  // 6. Kurtkalar va paltolar
  {
    id: 11,
    name: "Cashmere Blend Qora Klassik Palto",
    category: "Kurtkalar va paltolar",
    price: 1850000,
    oldPrice: 2300000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
    description: "Kashmir va tabiiy jun aralashmasidan tikilgan, sovuq mavsumda issiqlik va hashamat beruvchi palto."
  },
  {
    id: 12,
    name: "Nappa Tabiiy Charm Bomber Kurtka",
    category: "Kurtkalar va paltolar",
    price: 1690000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    description: "Yumshoq Nappa buzoq charmiga va oltin rangli metall zamoklarga ega premium kurtka."
  },

  // 7. Hudilar va sviterlar
  {
    id: 13,
    name: "Merino Wool Qora Vodolazka Sviter",
    category: "Hudilar va sviterlar",
    price: 490000,
    oldPrice: 600000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=800&q=80",
    description: "Kostyum ostidan ham, alohida ham kiyish mumkin bo‘lgan mayin merinos junli sviter."
  },
  {
    id: 14,
    name: "Heavyweight Premium Qora Hudi",
    category: "Hudilar va sviterlar",
    price: 460000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    description: "480 GSM zichlikdagi paxtadan tikilgan, shaklini yo‘qotmaydigan zamonaviy hudi."
  },

  // 8. Sport kiyimlari
  {
    id: 15,
    name: "Aurelius Tech-Fleece Sport To‘plami",
    category: "Sport kiyimlari",
    price: 780000,
    oldPrice: 950000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    description: "Mashg‘ulotlar va sayohatlar uchun mo‘ljallangan yengil, elastik va zamonaviy sport kostyumi."
  },
  {
    id: 16,
    name: "Pro-Active Compression Sport Futbolka",
    category: "Sport kiyimlari",
    price: 260000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
    description: "Namlikni tez bug‘latuvchi maxsus texnologik matodan tikilgan sport futbolkasi."
  },

  // 9. Oyoq kiyimlari (Shoes)
  {
    id: 17,
    name: "Venezia Qo‘lda Tikilgan Charm Oxford",
    category: "Oyoq kiyimlari (Shoes)",
    price: 1290000,
    oldPrice: 1550000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    description: "Tabiiy italyan charmidan qo‘l mehnati bilan tayyorlangan klassik qora Oxford tuflisi."
  },
  {
    id: 18,
    name: "Zamsh (Suede) Qora Loafer Tufli",
    category: "Oyoq kiyimlari (Shoes)",
    price: 1120000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
    description: "Yumshoq baxmal zamsh va ortopedik ichki taglikka ega qulay loafer."
  },

  // 10. Krossovkalar
  {
    id: 19,
    name: "Monarch Minimalist Charm Krossovka",
    category: "Krossovkalar",
    price: 890000,
    oldPrice: 1080000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    description: "Klassik shimlar va jinsilar bilan birdek mos tushadigan oq taglikli premium charm krossovka."
  },
  {
    id: 20,
    name: "Stealth Triple-Black Runner Krossovka",
    category: "Krossovkalar",
    price: 940000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Yengil amortizatsiya tizimi va zamonaviy aerodinamik dizaynga ega kundalik krossovka."
  },

  // 11. Soatlar
  {
    id: 21,
    name: "Aurelius Chronos Gold & Black Soati",
    category: "Soatlar",
    price: 3200000,
    oldPrice: 3900000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: "Sapfir shisha, Shveytsariya mexanizmi va 18K oltin qoplamali korpusga ega hashamatli erkaklar soati."
  },
  {
    id: 22,
    name: "obsidian Skeleton Mexanik Qo‘l Soati",
    category: "Soatlar",
    price: 2750000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
    description: "Ichki mexanizmi ko‘rinib turadigan, suv o‘tkazmaydigan zanglamas po‘lat korpusli soat."
  },

  // 12. Sumkalar va hamyonlar
  {
    id: 23,
    name: "Executive Tabiiy Charm Portfel Sumka",
    category: "Sumkalar va hamyonlar",
    price: 1150000,
    oldPrice: 1400000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    description: "Noutbuk va muhim hujjatlar uchun maxsus bo‘limlarga ega mustahkam charm biznes portfeli."
  },
  {
    id: 24,
    name: "Saffiano Charm Erkaklar Hamyoni",
    category: "Sumkalar va hamyonlar",
    price: 380000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "RFID himoyali, tirnalishga chidamli Saffiano charmidan ishlangan ixcham hamyon."
  },

  // 13. Kamarlar
  {
    id: 25,
    name: "Oltin To‘qali Ikki Tomonlama Charm Kamar",
    category: "Kamarlar",
    price: 340000,
    oldPrice: 420000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    description: "Ham qora, ham to‘q jigarrang tomondan taqish mumkin bo‘lgan tabiiy charm kamar."
  },
  {
    id: 26,
    name: "Minimalist Mat Qora Klassik Kamar",
    category: "Kamarlar",
    price: 310000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description: "Kostyum va klassik shimlar uchun mo‘ljallangan nozik metall to‘qali kamar."
  },

  // 14. Ko‘zoynaklar
  {
    id: 27,
    name: "Aviator Gold-Frame Quyosh Ko‘zoynagi",
    category: "Ko‘zoynaklar",
    price: 620000,
    oldPrice: 780000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    description: "UV400 himoyali polyarizatsiyalangan linza va yengil titan-oltin gardishli ko‘zoynak."
  },
  {
    id: 28,
    name: "Noir Wayfarer Qora Quyosh Ko‘zoynagi",
    category: "Ko‘zoynaklar",
    price: 560000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    description: "Har qanday yuz tuzilishiga mos tushadigan abadiy klassik qora atsetat ko‘zoynak."
  },

  // 15. Atirlar va parfyumeriya
  {
    id: 29,
    name: "Aurelius Oud & Amber Eau de Parfum (100ml)",
    category: "Atirlar va parfyumeriya",
    price: 980000,
    oldPrice: 1200000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    description: "Sharqona ud daraxti, iliq ambra va bergamot notalarini birlashtirgan 24 soatgacha turuvchi erkaklar atiri."
  },
  {
    id: 30,
    name: "Noir Cedarwood & Bergamot Parfyum (100ml)",
    category: "Atirlar va parfyumeriya",
    price: 890000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
    description: "Tetiklantiruvchi sitrus va kedr yog‘ochi uyg‘unligidagi kundalik hashamatli parfyum."
  },

  // 16. Aksessuarlar
  {
    id: 31,
    name: "100% Ipak Qora Galstuk va Cho‘ntak Ro‘molcha",
    category: "Aksessuarlar",
    price: 280000,
    oldPrice: 350000,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
    description: "Maxsus sovg‘a qutisida taqdim etiladigan sof ipak galstuk va mos rangdagi cho‘ntak ro‘molchasi."
  },
  {
    id: 32,
    name: "Oltin Qoplamali Zaponka (Cufflinks) To‘plami",
    category: "Aksessuarlar",
    price: 320000,
    oldPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    description: "Klassik ko‘ylak yenglariga o‘zgacha salobat bag‘ishlovchi oltin rangli zaponkalar."
  }
];

/* =========================================================
   2. HOLAT (STATE) VA LOCALSTORAGE BOSHQARUVI
========================================================= */
let state = {
  selectedCategory: "Barchasi",
  searchQuery: "",
  sortBy: "default",
  promoTab: "all",
  cart: JSON.parse(localStorage.getItem("aurelius_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("aurelius_wishlist")) || []
};

function saveCart() {
  localStorage.setItem("aurelius_cart", JSON.stringify(state.cart));
  updateBadges();
}

function saveWishlist() {
  localStorage.setItem("aurelius_wishlist", JSON.stringify(state.wishlist));
  updateBadges();
}

function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* =========================================================
   3. MAHSULOT KARTOCHKASINI YARATISH VA CHIZISH
========================================================= */
function createProductCardHTML(product) {
  const isWished = state.wishlist.includes(product.id);
  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return `
    <article class="product-card">
      <div class="card-image-wrap" onclick="openProductDetail(${product.id})">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="card-badges">
          ${discountPercent > 0 ? `<span class="tag-badge tag-discount">-${discountPercent}%</span>` : ""}
          ${product.isNew ? `<span class="tag-badge tag-new">Yangi</span>` : ""}
          ${product.isBestSeller ? `<span class="tag-badge tag-best">Top sotuv</span>` : ""}
        </div>
        <button class="wishlist-card-btn ${isWished ? "active" : ""}"
                onclick="event.stopPropagation(); toggleWishlist(${product.id})"
                title="Sevimlilarga qo‘shish">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <button class="card-quick-view" onclick="event.stopPropagation(); openProductDetail(${product.id})">
          Batafsil ko‘rish
        </button>
      </div>

      <div class="card-body">
        <span class="card-category">${product.category}</span>
        <h3 class="card-title" onclick="openProductDetail(${product.id})">${product.name}</h3>
        <div class="card-sizes">
          ${product.sizes.map(s => `<span class="size-pill">${s}</span>`).join("")}
        </div>
        <div class="card-footer">
          <div class="price-block">
            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
            <span class="current-price">${formatPrice(product.price)}</span>
          </div>
          <button class="add-cart-mini" onclick="addToCart(${product.id}, 'L', 1)">
            + Savatchaga
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  const container = document.getElementById("categoryButtons");
  container.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${state.selectedCategory === cat ? "active" : ""}"
            onclick="selectCategory('${cat.replace(/'/g, "\\'")}')">
      ${cat}
    </button>
  `).join("");
}

function renderBestsellers() {
  const grid = document.getElementById("bestsellersGrid");
  const bestList = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);
  grid.innerHTML = bestList.map(createProductCardHTML).join("");
}

function renderPromoSection() {
  const grid = document.getElementById("promoGrid");
  let list = PRODUCTS.filter(p => p.oldPrice !== null || p.isNew);

  if (state.promoTab === "discount") {
    list = PRODUCTS.filter(p => p.oldPrice !== null);
  } else if (state.promoTab === "new") {
    list = PRODUCTS.filter(p => p.isNew);
  }

  grid.innerHTML = list.slice(0, 8).map(createProductCardHTML).join("");
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsCount = document.getElementById("resultsCount");

  let filtered = [...PRODUCTS];

  // Kategoriya bo'yicha filtrlash
  if (state.selectedCategory !== "Barchasi") {
    filtered = filtered.filter(p => p.category === state.selectedCategory);
  }

  // Qidiruv bo'yicha filtrlash
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  // Narx yoki nom bo'yicha saralash
  if (state.sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  resultsCount.textContent = `Jami: ${filtered.length} ta mahsulot`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    grid.innerHTML = filtered.map(createProductCardHTML).join("");
  }
}

function renderAllSections() {
  renderBestsellers();
  renderPromoSection();
  renderCatalog();
}

/* =========================================================
   4. FILTRLASH, QIDIRUV VA BATAFSIL SAHIFA (MODAL)
========================================================= */
function selectCategory(category) {
  state.selectedCategory = category;
  renderCategories();
  renderCatalog();
}

let selectedDetailSize = "L";

function openProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  selectedDetailSize = "L";
  const isWished = state.wishlist.includes(product.id);
  const content = document.getElementById("productDetailContent");

  content.innerHTML = `
    <div class="detail-img-box">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="detail-info">
      <span class="section-tag">${product.category}</span>
      <h2>${product.name}</h2>
      <div class="detail-prices">
        <span class="detail-current-price">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
      </div>
      <p class="detail-desc">${product.description}</p>

      <div class="size-selector-box">
        <label>O‘lchamni tanlang:</label>
        <div class="size-buttons" id="detailSizeButtons">
          ${product.sizes.map(size => `
            <button type="button"
                    class="size-choice-btn ${size === selectedDetailSize ? "selected" : ""}"
                    onclick="chooseDetailSize('${size}', this)">
              ${size}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="detail-actions">
        <button class="btn btn-gold" style="flex:1" onclick="addSelectedProductToCart(${product.id})">
          Savatchaga qo‘shish
        </button>
        <button class="btn btn-outline" onclick="toggleWishlist(${product.id}); openProductDetail(${product.id})">
          ${isWished ? "♥ Sevimlilarda" : "♡ Sevimlilarga"}
        </button>
      </div>
    </div>
  `;

  document.getElementById("productModalBackdrop").classList.add("open");
}

function chooseDetailSize(size, btnElement) {
  selectedDetailSize = size;
  document.querySelectorAll("#detailSizeButtons .size-choice-btn").forEach(btn => {
    btn.classList.remove("selected");
  });
  btnElement.classList.add("selected");
}

function addSelectedProductToCart(productId) {
  addToCart(productId, selectedDetailSize, 1);
  document.getElementById("productModalBackdrop").classList.remove("open");
}

/* =========================================================
   5. SAVATCHA (CART) VA SEVIMLILAR (WISHLIST) FUNKSIYALARI
========================================================= */
function addToCart(productId, size = "L", quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = state.cart.findIndex(
    item => item.productId === productId && item.size === size
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += quantity;
  } else {
    state.cart.push({
      productId,
      size,
      quantity
    });
  }

  saveCart();
  renderCartDrawer();
  showToast(`"${product.name}" (${size}) savatchaga qo‘shildi!`);
}

function updateCartQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].quantity += delta;

  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }

  saveCart();
  renderCartDrawer();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  renderCartDrawer();
  showToast("Mahsulot savatchadan o‘chirildi.");
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);

  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`"${product.name}" sevimlilardan olib tashlandi.`);
  } else {
    state.wishlist.push(productId);
    showToast(`"${product.name}" sevimlilarga saqlandi!`);
  }

  saveWishlist();
  renderAllSections();
  renderWishlistDrawer();
}

function updateBadges() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartBadge").textContent = totalCartItems;
  document.getElementById("drawerCartCount").textContent = totalCartItems;

  document.getElementById("wishlistBadge").textContent = state.wishlist.length;
  document.getElementById("drawerWishlistCount").textContent = state.wishlist.length;
}

function calculateCartTotals() {
  let subtotal = 0;
  state.cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (product) {
      subtotal += product.price * item.quantity;
    }
  });
  const shipping = subtotal > 0 && subtotal < 500000 ? 35000 : 0;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping
  };
}

function renderCartDrawer() {
  const container = document.getElementById("cartItemsContainer");
  const footer = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding: 40px 15px;">
        <div class="empty-icon">🛍️</div>
        <h4>Savatchangiz bo‘sh</h4>
        <p>Yoqtirgan kiyimlaringizni tanlab savatchaga qo‘shing.</p>
      </div>
    `;
    footer.classList.add("hidden");
    return;
  }

  footer.classList.remove("hidden");

  container.innerHTML = state.cart.map((item, idx) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return "";
    return `
      <div class="drawer-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="drawer-item-info">
          <div class="drawer-item-title">${product.name}</div>
          <div class="drawer-item-meta">O‘lcham: <strong>${item.size}</strong></div>
          <div class="drawer-item-price">${formatPrice(product.price * item.quantity)}</div>
          <div class="qty-controls">
            <div class="qty-box">
              <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeCartItem(${idx})">O‘chirish</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const totals = calculateCartTotals();
  document.getElementById("shippingCostText").textContent =
    totals.shipping === 0 ? "Bepul" : formatPrice(totals.shipping);
  document.getElementById("cartTotalAmount").textContent = formatPrice(totals.total);
}

function renderWishlistDrawer() {
  const container = document.getElementById("wishlistItemsContainer");

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding: 40px 15px;">
        <div class="empty-icon">♡</div>
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Mahsulot kartochkasidagi yurakcha belgisini bosib saqlang.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist.map(id => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return "";
    return `
      <div class="drawer-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="drawer-item-info">
          <div class="drawer-item-title">${product.name}</div>
          <div class="drawer-item-meta">${product.category}</div>
          <div class="drawer-item-price">${formatPrice(product.price)}</div>
          <div class="qty-controls">
            <button class="add-cart-mini" onclick="addToCart(${product.id}, 'L', 1)">+ Savatchaga</button>
            <button class="remove-btn" onclick="toggleWishlist(${product.id})">O‘chirish</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

/* =========================================================
   6. BUYURTMA BERISH (CHECKOUT) TIZIMI
========================================================= */
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Buyurtma berish uchun avval savatchaga mahsulot qo‘shing.");
    return;
  }

  document.getElementById("cartBackdrop").classList.remove("open");
  document.getElementById("checkoutContainer").classList.remove("hidden");
  document.getElementById("orderSuccessView").classList.add("hidden");

  const list = document.getElementById("checkoutItemsList");
  list.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.productId);
    return `
      <div class="checkout-mini-item">
        <span>${p.name} (${item.size}) × ${item.quantity}</span>
        <strong>${formatPrice(p.price * item.quantity)}</strong>
      </div>
    `;
  }).join("");

  const totals = calculateCartTotals();
  document.getElementById("checkoutSubtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("checkoutShipping").textContent =
    totals.shipping === 0 ? "Bepul" : formatPrice(totals.shipping);
  document.getElementById("checkoutGrandTotal").textContent = formatPrice(totals.total);

  document.getElementById("checkoutModalBackdrop").classList.add("open");
}

/* =========================================================
   7. HODISALARNI (EVENT LISTENERS) ULASH
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderAllSections();
  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();

  // Qidiruv (Search)
  const searchInput = document.getElementById("searchInput");
  const searchClearBtn = document.getElementById("searchClearBtn");

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    searchClearBtn.classList.toggle("visible", state.searchQuery.length > 0);
    renderCatalog();
  });

  searchClearBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    searchClearBtn.classList.remove("visible");
    renderCatalog();
  });

  // Narx bo'yicha saralash
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Chegirmalar va yangiliklar tablari
  document.querySelectorAll(".promo-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".promo-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.promoTab = tab.dataset.promo;
      renderPromoSection();
    });
  });

  // Filtrlarni tozalash
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.selectedCategory = "Barchasi";
    state.searchQuery = "";
    state.sortBy = "default";
    searchInput.value = "";
    searchClearBtn.classList.remove("visible");
    document.getElementById("sortSelect").value = "default";
    renderCategories();
    renderCatalog();
  });

  // Footer kategoriya havolalari
  document.querySelectorAll("[data-cat-jump]").forEach(link => {
    link.addEventListener("click", () => {
      selectCategory(link.dataset.catJump);
    });
  });

  // Mobil menyu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Drawer va Modallarni ochish / yopish
  document.getElementById("openCartBtn").addEventListener("click", () => {
    renderCartDrawer();
    document.getElementById("cartBackdrop").classList.add("open");
  });

  document.getElementById("closeCartBtn").addEventListener("click", () => {
    document.getElementById("cartBackdrop").classList.remove("open");
  });

  document.getElementById("openWishlistBtn").addEventListener("click", () => {
    renderWishlistDrawer();
    document.getElementById("wishlistBackdrop").classList.add("open");
  });

  document.getElementById("closeWishlistBtn").addEventListener("click", () => {
    document.getElementById("wishlistBackdrop").classList.remove("open");
  });

  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModalBackdrop").classList.remove("open");
  });

  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);

  document.getElementById("closeCheckoutModal").addEventListener("click", () => {
    document.getElementById("checkoutModalBackdrop").classList.remove("open");
  });

  // Backdrop bosilganda yopish
  ["productModalBackdrop", "cartBackdrop", "wishlistBackdrop", "checkoutModalBackdrop"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("click", (e) => {
      if (e.target === el) {
        el.classList.remove("open");
      }
    });
  });

  // Buyurtma formasini yuborish
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const city = document.getElementById("custCity").value;
    const address = document.getElementById("custAddress").value.trim();
    const payment = document.querySelector('input[name="paymentMethod"]:checked').value;
    const totals = calculateCartTotals();
    const orderNumber = "AUR-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("orderSuccessDetails").innerHTML = `
      Hurmatli <strong>${name}</strong>, sizning <strong>#${orderNumber}</strong> raqamli buyurtmangiz muvaffaqiyatli rasmiylashtirildi.<br><br>
      <strong>Manzil:</strong> ${city}, ${address}<br>
      <strong>Telefon:</strong> ${phone}<br>
      <strong>To‘lov turi:</strong> ${payment}<br>
      <strong>Jami summa:</strong> <span class="gold-text">${formatPrice(totals.total)}</span><br><br>
      Operatorlarimiz tez orada siz bilan bog‘lanishadi.
    `;

    // Savatchani tozalash
    state.cart = [];
    saveCart();
    renderCartDrawer();
    e.target.reset();

    document.getElementById("checkoutContainer").classList.add("hidden");
    document.getElementById("orderSuccessView").classList.remove("hidden");
  });

  document.getElementById("continueShoppingBtn").addEventListener("click", () => {
    document.getElementById("checkoutModalBackdrop").classList.remove("open");
  });
});