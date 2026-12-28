// Shevoy Fashion product catalogue.
// Real products researched on Meesho on 2026-12-27.
// Pricing is calculated in app.js:
//   COD price    = costPrice + shipping + margin
//   Online price = COD price - 5%, but never below
//                  costPrice + shipping + 40% of margin (protected floor)
// shipping is 0 because Meesho showed no separate delivery charge for
// these products; the margin includes a safety buffer. MRP is the
// genuine MRP shown on the supplier listing. Each product carries
// 3-4 image URLs so customers can see it from different angles; the
// first image is the main photo on the product card and the rest
// appear in the product gallery.
// "meeshoUrl" is for the store owner's reference only and is never
// shown to customers.
window.PRODUCTS = [
  {
    id: "SF-P001",
    name: "Georgette Partywear Saree",
    category: "Sarees",
    images: [
      "https://images.meesho.com/images/products/496972175/pvx9e_512.webp?width=512",
      "https://images.meesho.com/images/products/496972175/nasgb_512.webp?width=512",
      "https://images.meesho.com/images/products/496972175/tfzse_512.webp?width=512"
    ],
    mrp: 2999,
    costPrice: 281,
    shipping: 0,
    margin: 90,
    returnDays: 7,
    rating: 4.0,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/saree-georgette-saree-saree-new-collection-redy-to-wear-saree-saree-silk-saree-partywear-saree/p/87vu6n",
    description: "Lightweight georgette saree with a partywear look that drapes easily. A comfortable choice for functions and festive evenings."
  },
  {
    id: "SF-P002",
    name: "Kanjivaram Soft Banarasi Silk Saree with Blouse Piece – Wine",
    category: "Sarees",
    images: [
      "https://images.meesho.com/images/products/537307277/cwp5r_512.webp?width=512",
      "https://images.meesho.com/images/products/537307277/myjln_512.webp?width=512",
      "https://images.meesho.com/images/products/537307277/zbs3j_512.webp?width=512"
    ],
    mrp: 1499,
    costPrice: 391,
    shipping: 0,
    margin: 130,
    returnDays: 7,
    rating: 4.1,
    sizes: ["Free Size"],
    colors: ["Wine"],
    meeshoUrl: "https://www.meesho.com/womens-kanjivaram-soft-banarasi-silk-saree-with-blouse-piece-wine/p/8vwcy5",
    description: "Soft Banarasi silk-blend saree in a rich wine shade with a matching blouse piece. Made for weddings and traditional occasions."
  },
  {
    id: "SF-P003",
    name: "Printed Soft Cotton Kurti Set",
    category: "Kurtis",
    images: [
      "https://images.meesho.com/images/products/467919268/7iyie_512.webp?width=512",
      "https://images.meesho.com/images/products/467919268/eydm1_512.webp?width=512",
      "https://images.meesho.com/images/products/467919268/ubxa8_512.webp?width=512",
      "https://images.meesho.com/images/products/467919268/2bcbe_512.webp?width=512"
    ],
    mrp: 2699,
    costPrice: 411,
    shipping: 0,
    margin: 120,
    returnDays: 7,
    rating: 4.1,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/vidusha-printed-soft-cotton-kurti-set-for-womens/p/7ql4tg",
    description: "Printed soft cotton kurti set with a breathable, comfortable fit. Easy everyday ethnic wear for home and outings."
  },
  {
    id: "SF-P004",
    name: "Khadi Cotton Kurti Set with Dupatta and Trouser – Pink",
    category: "Kurtis",
    images: [
      "https://images.meesho.com/images/products/537667050/s7lq7_512.webp?width=512",
      "https://images.meesho.com/images/products/537667050/1o6x0_512.webp?width=512",
      "https://images.meesho.com/images/products/537667050/f3k5o_512.webp?width=512"
    ],
    mrp: 999,
    costPrice: 241,
    shipping: 0,
    margin: 80,
    returnDays: 7,
    rating: 4.0,
    sizes: ["S", "M", "L"],
    colors: ["Pink"],
    meeshoUrl: "https://www.meesho.com/kurti-set-with-dupatta-cotton-kurti-khadi-cotton-kurti-with-trouser/p/8w42ju",
    description: "Khadi cotton kurti set in pink with a matching dupatta and trouser. A complete, ready-to-wear ethnic outfit."
  },
  {
    id: "SF-P005",
    name: "Black Sequin Border Dupatta",
    category: "Dupattas",
    images: [
      "https://images.meesho.com/images/products/516546266/vimop_512.webp?width=512",
      "https://images.meesho.com/images/products/516546266/0u2kq_512.webp?width=512",
      "https://images.meesho.com/images/products/516546266/a3t9i_512.webp?width=512",
      "https://images.meesho.com/images/products/516546266/8o9gy_512.webp?width=512"
    ],
    mrp: 999,
    costPrice: 141,
    shipping: 0,
    margin: 60,
    returnDays: 7,
    rating: 4.4,
    sizes: ["Free Size"],
    colors: ["Black"],
    meeshoUrl: "https://www.meesho.com/nazmeen-4-side-aarko-dimond-black-dupatta/p/8jjdne",
    description: "Black dupatta with a sequin border on all four sides. Pairs well with kurtis, suits and festive outfits."
  },
  {
    id: "SF-P006",
    name: "South Indian Gold-Plated Choker Necklace Set with Earrings",
    category: "Jewellery",
    images: [
      "https://images.meesho.com/images/products/169820086/pmthi_512.webp?width=512",
      "https://images.meesho.com/images/products/169820086/fioza_512.webp?width=512",
      "https://images.meesho.com/images/products/169820086/dtauw_512.webp?width=512",
      "https://images.meesho.com/images/products/169820086/yufz2_512.webp?width=512"
    ],
    mrp: 450,
    costPrice: 190,
    shipping: 0,
    margin: 70,
    returnDays: 7,
    rating: 4.1,
    sizes: ["Free Size"],
    colors: ["Multicolor"],
    meeshoUrl: "https://www.meesho.com/south-indian-jewellery-set/p/2t3u0m",
    description: "Gold-plated South Indian style choker necklace set with matching earrings and pearl drops. Perfect for sarees and festive ethnic looks."
  },
  {
    id: "SF-P007",
    name: "Trending Gold Choker Jewellery Set",
    category: "Jewellery",
    images: [
      "https://images.meesho.com/images/products/296496623/uyszr_512.webp?width=512",
      "https://images.meesho.com/images/products/296496623/6k0x3_512.webp?width=512",
      "https://images.meesho.com/images/products/296496623/6p9e2_512.webp?width=512",
      "https://images.meesho.com/images/products/296496623/xlfvn_512.webp?width=512"
    ],
    mrp: 599,
    costPrice: 160,
    shipping: 0,
    margin: 60,
    returnDays: 7,
    rating: 4.1,
    sizes: ["Free Size"],
    colors: ["Gold"],
    meeshoUrl: "https://www.meesho.com/premium-quality-trending-design-choker-jewellery-set-for-women-girls/p/4wiy9b",
    description: "Gold-tone choker jewellery set in a trending design. Suits sarees, lehengas and festive looks."
  },
  {
    id: "SF-P008",
    name: "Stylish PU Handbag",
    category: "Handbags",
    images: [
      "https://images.meesho.com/images/products/547313204/q2xgg_512.webp?width=512",
      "https://images.meesho.com/images/products/547313204/9x3k2_512.webp?width=512",
      "https://images.meesho.com/images/products/547313204/juhk6_512.webp?width=512"
    ],
    mrp: 499,
    costPrice: 217,
    shipping: 0,
    margin: 80,
    returnDays: 7,
    rating: 4.4,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/new-stylish-handbag-girls/p/91utkk",
    description: "Stylish PU handbag for daily use, with room for your everyday essentials. Goes with both ethnic and casual outfits."
  },
  {
    id: "SF-P009",
    name: "Men's Silver Chain Analog Watch \u2013 Green Dial",
    category: "Watches",
    images: [
      "https://images.meesho.com/images/products/406416140/reeql_512.webp?width=512",
      "https://images.meesho.com/images/products/406416140/q83tr_512.webp?width=512",
      "https://images.meesho.com/images/products/406416140/8lfy1_512.webp?width=512",
      "https://images.meesho.com/images/products/406416140/mwzeh_512.webp?width=512"
    ],
    mrp: 250,
    costPrice: 245,
    shipping: 0,
    margin: 80,
    returnDays: 7,
    rating: 4.1,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/silver-stainless-chain-green-dial-mens-boys-analog-watch/p/6pywp8",
    description: "Silver stainless-steel chain analog watch with a green dial for men and boys. A smart everyday and party look.",
    keywords: "watch men boys analog ghadi"
  },
  {
    id: "SF-P010",
    name: "Women's Rose Gold Analog Watch",
    category: "Watches",
    images: [
      "https://images.meesho.com/images/products/460533952/t4ktd_512.webp?width=512",
      "https://images.meesho.com/images/products/460533952/mvebm_512.webp?width=512",
      "https://images.meesho.com/images/products/460533952/pltnc_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 183,
    shipping: 0,
    margin: 70,
    returnDays: 7,
    rating: 4.3,
    sizes: ["Free Size"],
    colors: ["Rose Gold"],
    meeshoUrl: "https://www.meesho.com/trendy-women-analog-watch-for-women-and-girls-watch/p/7m6u9s",
    description: "Trendy rose gold analog watch for women and girls. Pairs beautifully with ethnic and western outfits.",
    keywords: "watch women girls analog ghadi"
  },
  {
    id: "SF-P011",
    name: "Manual Vegetable & Fruit Chopper 450ml",
    category: "Kitchen Tools",
    images: [
      "https://images.meesho.com/images/products/224092807/bjr0t_512.webp?width=512",
      "https://images.meesho.com/images/products/224092807/4jvkl_512.webp?width=512",
      "https://images.meesho.com/images/products/224092807/tuy4g_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 124,
    shipping: 0,
    margin: 50,
    returnDays: 7,
    rating: 4.1,
    sizes: ["Free Size"],
    colors: ["Green"],
    meeshoUrl: "https://www.meesho.com/compact-chopper-with-blades-effortlessly-chopping-big-size-kitchen-dori-handy-vegetable-and-fruit-manual-onion-dry-fruit-salad-maker-vegetable-quick-chopper-450-ml-green/p/3pf347",
    description: "Handy pull-cord chopper for onion, vegetables, fruits and dry fruits. Chop salad in seconds without electricity.",
    keywords: "kitchen chopper vegetable cutter gadget"
  },
  {
    id: "SF-P012",
    name: "Rechargeable USB Milk & Coffee Frother",
    category: "Kitchen Tools",
    images: [
      "https://images.meesho.com/images/products/629148694/qduuz_512.webp?width=512",
      "https://images.meesho.com/images/products/629148694/b5etl_512.webp?width=512",
      "https://images.meesho.com/images/products/629148694/nnwys_512.webp?width=512"
    ],
    mrp: 180,
    costPrice: 176,
    shipping: 0,
    margin: 60,
    returnDays: 7,
    rating: 4.4,
    sizes: ["Free Size"],
    colors: ["Black"],
    meeshoUrl: "https://www.meesho.com/wappler-coffee-frother-rechargeable-hand-blender-usb-milk-frother-with-stand-for-lattes-cappuccinos-matcha-electric-whisk-with-usb-cable-stand-manual-for-coffee-lovers/p/aeku8m",
    description: "USB rechargeable frother with stand for cappuccino, latte and matcha at home. Cafe-style foam in seconds.",
    keywords: "kitchen coffee frother milk blender gadget"
  },
  {
    id: "SF-P013",
    name: "M19 Wireless Bluetooth Earbuds with LED Display Case",
    category: "Earbuds",
    images: [
      "https://images.meesho.com/images/products/1202267204/fmcl5_512.webp?width=512",
      "https://images.meesho.com/images/products/1202267204/uf7af_512.webp?width=512",
      "https://images.meesho.com/images/products/1202267204/j0tha_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 313,
    shipping: 0,
    margin: 100,
    returnDays: 7,
    rating: 4.2,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/m19-wireless-bluetooth-earbuds-with-led-display-wireless-charging-case-touch-control-bb150/p/jvsrb8",
    description: "Wireless Bluetooth earbuds with LED battery display case and touch control. Clear sound for music and calls.",
    keywords: "airpods earbuds wireless bluetooth earphones"
  },
  {
    id: "SF-P014",
    name: "Bluetooth 5.3 TWS Wireless Earbuds \u2013 Black",
    category: "Earbuds",
    images: [
      "https://images.meesho.com/images/products/671126976/y9fif_512.webp?width=512",
      "https://images.meesho.com/images/products/671126976/cmyv2_512.webp?width=512",
      "https://images.meesho.com/images/products/671126976/h9np2_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 258,
    shipping: 0,
    margin: 90,
    returnDays: 7,
    rating: 4.0,
    sizes: ["Free Size"],
    colors: ["Black"],
    meeshoUrl: "https://www.meesho.com/wireless-earbuds-bluetooth-53-tws-earphones-tws-earphones-full-touch-control-headphone-built-in-microphone-immersive-sound-quality-black/p/b3kkw0",
    description: "Bluetooth 5.3 true-wireless earbuds with touch control and built-in microphone. Comfortable fit, immersive sound.",
    keywords: "airpods earbuds wireless bluetooth earphones"
  },
  {
    id: "SF-P015",
    name: "Mini Bluetooth Speaker with LED Light",
    category: "Speakers",
    images: [
      "https://images.meesho.com/images/products/671137342/0xzjz_512.webp?width=512",
      "https://images.meesho.com/images/products/671137342/namh3_512.webp?width=512",
      "https://images.meesho.com/images/products/671137342/royt4_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 264,
    shipping: 0,
    margin: 90,
    returnDays: 7,
    rating: 4.0,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/mini-portable-wireless-bluetooth-speaker-with-led-light-metallic-finish-multicolor-bluetooth-speaker-wireless-speaker-mini-speaker/p/b3ksvy",
    description: "Portable mini Bluetooth speaker with LED light and metallic finish. Small size, fun party sound anywhere.",
    keywords: "speaker bluetooth mini portable"
  },
  {
    id: "SF-P016",
    name: "Pocket-Size Mini Bluetooth Speaker with Mic",
    category: "Speakers",
    images: [
      "https://images.meesho.com/images/products/1098027329/bbrpu_512.webp?width=512",
      "https://images.meesho.com/images/products/1098027329/ephb3_512.webp?width=512",
      "https://images.meesho.com/images/products/1098027329/7zlzm_512.webp?width=512"
    ],
    mrp: 267,
    costPrice: 258,
    shipping: 0,
    margin: 90,
    returnDays: 7,
    rating: 4.1,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/dd-bluetooth-speakers-portable-small-pocket-size-super-mini-wireless-speaker-tiny-body-loud-voice-with-microphone-for-smartphones-multicolor-stardard/p/i5qjb5",
    description: "Super mini pocket Bluetooth speaker with microphone. Tiny body, loud voice \u2014 carry your music everywhere.",
    keywords: "speaker bluetooth mini portable"
  },
  {
    id: "SF-P017",
    name: "Pure Cotton Sambalpuri Ikat Printed Saree",
    category: "Sarees",
    images: [
      "https://images.meesho.com/images/products/467830800/939hv_512.webp?width=512",
      "https://images.meesho.com/images/products/467830800/wey9x_512.webp?width=512",
      "https://images.meesho.com/images/products/467830800/tptqe_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 473,
    shipping: 0,
    margin: 140,
    returnDays: 7,
    rating: 4.2,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/pure-cotton-sambalpuri-printed-saree-pasapalli-ikat/p/7qj8k0",
    description: "Pure cotton Sambalpuri Pasapalli Ikat printed saree. Traditional Odisha weave look, comfortable for all-day wear.",
    keywords: "saree cotton sambalpuri ikat sari"
  },
  {
    id: "SF-P018",
    name: "Chiffon Printed Daily Wear Saree",
    category: "Sarees",
    images: [
      "https://images.meesho.com/images/products/463544407/su99f_512.webp?width=512",
      "https://images.meesho.com/images/products/463544407/3pfuz_512.webp?width=512",
      "https://images.meesho.com/images/products/463544407/a3ift_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 308,
    shipping: 0,
    margin: 100,
    returnDays: 7,
    rating: 4.0,
    sizes: ["Free Size"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/elegant-chiffon-printed-daily-wear-saree-lightweight-stylish-printed-daily-and-party-wear-saree/p/7nzd5j",
    description: "Lightweight chiffon printed saree for daily and party wear. Soft drape with an elegant print.",
    keywords: "saree chiffon printed sari"
  },
  {
    id: "SF-P019",
    name: "Rayon Anarkali Kurti Palazzo Dupatta Set",
    category: "Kurtis",
    images: [
      "https://images.meesho.com/images/products/607970240/btk5o_512.webp?width=512",
      "https://images.meesho.com/images/products/607970240/ynpbn_512.webp?width=512",
      "https://images.meesho.com/images/products/607970240/5pspb_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 487,
    shipping: 0,
    margin: 140,
    returnDays: 7,
    rating: 4.1,
    sizes: ["XS", "S", "M", "L", "XXL"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/women-rayon-anarkali-kurti-pallazo-dupatta-set/p/a1ywu8",
    description: "Flowy rayon Anarkali kurti with palazzo and dupatta. A graceful festive and party outfit.",
    keywords: "kurti anarkali palazzo suit set"
  },
  {
    id: "SF-P020",
    name: "Baby Dungaree Clothing Set (0\u20131 Year)",
    category: "Kidswear",
    images: [
      "https://images.meesho.com/images/products/384273581/xnnsu_512.webp?width=512",
      "https://images.meesho.com/images/products/384273581/b5yfb_512.webp?width=512",
      "https://images.meesho.com/images/products/384273581/hpad1_512.webp?width=512"
    ],
    mrp: 147,
    costPrice: 143,
    shipping: 0,
    margin: 50,
    returnDays: 7,
    rating: 4.2,
    sizes: ["0-2 Months", "2-6 Months", "6-12 Months"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/lipbra-baby-boy-and-baby-girl-beautifull-dungaree-kids-dungaree-baby-dungaree-dungaree-for-baby-dungaree-for-kids-baby-clothing-set-baby-clothe-baby-clothes-clothes-for-baby-baby-frock-frock-for-baby-baby-clothes-for-summer/p/6csbe5",
    description: "Cute dungaree clothing set for baby boys and girls. Soft and comfortable for your little one.",
    keywords: "kids baby dungaree kidswear children"
  },
  {
    id: "SF-P021",
    name: "Boys Cotton Top & Bottom Set",
    category: "Kidswear",
    images: [
      "https://images.meesho.com/images/products/440654463/ecasr_512.webp?width=512",
      "https://images.meesho.com/images/products/440654463/fieki_512.webp?width=512",
      "https://images.meesho.com/images/products/440654463/pmsch_512.webp?width=512"
    ],
    mrp: 0,
    costPrice: 249,
    shipping: 0,
    margin: 80,
    returnDays: 7,
    rating: 4.4,
    sizes: ["2-3 Years", "3-4 Years", "4-5 Years", "5-6 Years"],
    colors: [],
    meeshoUrl: "https://www.meesho.com/boys-top-and-bottom-set/p/7acr5r",
    description: "Cotton top and bottom set for boys. Comfortable daily wear in fun styles.",
    keywords: "kids boys kidswear children set"
  }
];
