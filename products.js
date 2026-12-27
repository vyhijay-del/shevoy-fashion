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
  }
];
