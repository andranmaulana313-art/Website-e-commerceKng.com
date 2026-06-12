// ===== NEXSHOP DATA.JS =====
// Seed data for the e-commerce application

const SEED_CATEGORIES = [
  { id: 'electronics', name: 'Elektronik', icon: '📱', color: '#6C63FF' },
  { id: 'fashion', name: 'Fashion', icon: '👕', color: '#FF6584' },
  { id: 'beauty', name: 'Kecantikan', icon: '💄', color: '#FF8FAB' },
  { id: 'sports', name: 'Olahraga', icon: '⚽', color: '#2DD36F' },
  { id: 'home', name: 'Rumah Tangga', icon: '🏠', color: '#FFBE3D' },
  { id: 'books', name: 'Buku', icon: '📚', color: '#3DC2FF' },
  { id: 'food', name: 'Makanan', icon: '🍕', color: '#EB445A' },
  { id: 'toys', name: 'Mainan', icon: '🎮', color: '#A855F7' }
];

const SEED_PRODUCTS = [
  // ELECTRONICS
  {
    id: 'p001', name: 'Smartphone Galaxy Ultra 15 Pro Max', category: 'electronics',
    price: 12999000, originalPrice: 15999000, brand: 'Samsung',
    description: 'Flagship terbaru dengan layar Dynamic AMOLED 6.8 inci, prosesor Snapdragon 8 Gen 3, RAM 12GB, baterai 5000mAh, kamera 200MP dengan AI photography.',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80',
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&q=80',
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80'
    ],
    stock: 47, tags: ['flash-sale', 'featured', 'hot'], rating: 4.8, reviews: 342, views: 5820, wishlisted: 234
  },
  {
    id: 'p002', name: 'Laptop Gaming ROG Zephyrus M16', category: 'electronics',
    price: 24999000, originalPrice: 28999000, brand: 'ASUS',
    description: 'Laptop gaming premium dengan Intel Core i9 13th Gen, RTX 4060, RAM 32GB DDR5, SSD 1TB NVMe, layar 2K 165Hz IPS.',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80'
    ],
    stock: 12, tags: ['featured', 'hot'], rating: 4.9, reviews: 156, views: 4200, wishlisted: 189
  },
  {
    id: 'p003', name: 'True Wireless Earbuds Pro ANC', category: 'electronics',
    price: 899000, originalPrice: 1299000, brand: 'Sony',
    description: 'Earbuds premium dengan Active Noise Cancellation, driver 10mm, konektivitas Bluetooth 5.3, tahan air IPX5, baterai hingga 30 jam.',
    images: [
      'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
      'https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80',
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80'
    ],
    stock: 89, tags: ['flash-sale', 'new'], rating: 4.6, reviews: 521, views: 3100, wishlisted: 412
  },
  {
    id: 'p004', name: 'Smart Watch Series 9 Health Monitor', category: 'electronics',
    price: 3499000, originalPrice: 4299000, brand: 'Apple',
    description: 'Smartwatch terkini dengan pemantauan kesehatan 24/7, ECG, SpO2, deteksi detak jantung, layar Always-On OLED, GPS bawaan.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
      'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80'
    ],
    stock: 33, tags: ['featured'], rating: 4.7, reviews: 287, views: 2900, wishlisted: 198
  },
  {
    id: 'p005', name: 'Kamera Mirrorless Sony Alpha A7IV', category: 'electronics',
    price: 38999000, originalPrice: 42000000, brand: 'Sony',
    description: 'Kamera full-frame 33MP, video 4K 60fps, eye-tracking AF, dual slot SD card, IBIS 5-axis, konektivitas WiFi dan Bluetooth.',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80',
      'https://images.unsplash.com/photo-1564466809058-bf4114d55352?w=600&q=80',
      'https://images.unsplash.com/photo-1581591524425-c7e0978865fc?w=600&q=80',
      'https://images.unsplash.com/photo-1624913503273-5f9c4e980dba?w=600&q=80'
    ],
    stock: 8, tags: ['hot'], rating: 4.9, reviews: 89, views: 1850, wishlisted: 156
  },
  // FASHION
  {
    id: 'p006', name: 'Jaket Bomber Premium Kulit Asli', category: 'fashion',
    price: 1299000, originalPrice: 1899000, brand: 'H&M Premium',
    description: 'Jaket bomber berbahan kulit asli berkualitas tinggi, desain modern, cocok untuk semi formal dan casual. Tersedia berbagai ukuran.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
      'https://images.unsplash.com/photo-1548710148-0dc31d4edc6d?w=600&q=80',
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80'
    ],
    stock: 52, tags: ['flash-sale', 'featured'], rating: 4.5, reviews: 203, views: 2100, wishlisted: 167
  },
  {
    id: 'p007', name: 'Sneakers Running Air Max Ultra', category: 'fashion',
    price: 1599000, originalPrice: 2099000, brand: 'Nike',
    description: 'Sepatu lari premium dengan teknologi Air Max, bantalan responsif, upper mesh breathable, cocok untuk lari jarak jauh dan sehari-hari.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80'
    ],
    stock: 78, tags: ['new', 'featured'], rating: 4.7, reviews: 445, views: 3800, wishlisted: 321
  },
  {
    id: 'p008', name: 'Dress Casual Wanita Floral Premium', category: 'fashion',
    price: 449000, originalPrice: 699000, brand: 'Zara',
    description: 'Dress casual motif floral modern, bahan rayon adem, cocok untuk berbagai kesempatan. Desain slim fit dengan aksen pita di pinggang.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80',
      'https://images.unsplash.com/photo-1496217590455-aa63a8550c23?w=600&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80'
    ],
    stock: 124, tags: ['flash-sale', 'new'], rating: 4.4, reviews: 312, views: 2400, wishlisted: 289
  },
  {
    id: 'p009', name: 'Tas Kulit Genuine Leather Shoulder Bag', category: 'fashion',
    price: 2199000, originalPrice: 3499000, brand: 'Coach',
    description: 'Tas shoulder bag dari kulit asli berkualitas premium, ruang yang luas, hardware warna gold, tali adjustable panjang.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
      'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=600&q=80',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80'
    ],
    stock: 23, tags: ['featured', 'hot'], rating: 4.8, reviews: 178, views: 1900, wishlisted: 143
  },
  {
    id: 'p010', name: 'Kemeja Batik Modern Premium', category: 'fashion',
    price: 299000, originalPrice: null, brand: 'Danar Hadi',
    description: 'Kemeja batik tulis asli motif kawung modern, bahan katun primissima, cocok untuk formal maupun casual. Tersedia ukuran S-XXL.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80',
      'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&q=80',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80',
      'https://images.unsplash.com/photo-1604467715878-83e57e8bc129?w=600&q=80'
    ],
    stock: 200, tags: ['new'], rating: 4.3, reviews: 89, views: 980, wishlisted: 67
  },
  // BEAUTY
  {
    id: 'p011', name: 'Skincare Set Vitamin C Glow Series', category: 'beauty',
    price: 389000, originalPrice: 599000, brand: 'The Ordinary',
    description: 'Paket skincare lengkap dengan serum vitamin C 20%, moisturizer SPF30, eye cream, dan toner. Formulasi dermatologis untuk kulit cerah.',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
      'https://images.unsplash.com/photo-1571782742078-1e89b70cf96d?w=600&q=80',
      'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=600&q=80'
    ],
    stock: 156, tags: ['flash-sale', 'featured', 'hot'], rating: 4.7, reviews: 892, views: 5200, wishlisted: 678
  },
  {
    id: 'p012', name: 'Parfum EDP Rose Elixir 100ml', category: 'beauty',
    price: 749000, originalPrice: 999000, brand: 'Dior',
    description: 'Parfum wanita premium dengan aroma mawar Turki, peony, dan musk putih. Ketahanan 8-10 jam. Kemasan botol mewah eksklusif.',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=600&q=80',
      'https://images.unsplash.com/photo-1590156562745-5b9264a78c1d?w=600&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?w=600&q=80'
    ],
    stock: 45, tags: ['featured'], rating: 4.9, reviews: 234, views: 2800, wishlisted: 312
  },
  {
    id: 'p013', name: 'Lipstik Matte Tahan Lama 24H', category: 'beauty',
    price: 189000, originalPrice: 259000, brand: 'MAC',
    description: 'Lipstik matte formula tahan lama 24 jam, tidak luntur, tersedia 15 warna dari nude hingga bold. Formula bebas paraben dan cruelty-free.',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4e6232bf2176?w=600&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80',
      'https://images.unsplash.com/photo-1571878221018-5a8f3264cffa?w=600&q=80',
      'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=600&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80'
    ],
    stock: 312, tags: ['new', 'flash-sale'], rating: 4.5, reviews: 567, views: 3400, wishlisted: 445
  },
  // SPORTS
  {
    id: 'p014', name: 'Sepeda Gunung MTB Carbon 29"', category: 'sports',
    price: 14999000, originalPrice: 18999000, brand: 'Trek',
    description: 'Sepeda gunung full-suspension frame karbon, suspensi Fox 140mm, groupset Shimano XT 12-speed, rem hidrolik, cocok trail agresif.',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600&q=80',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&q=80',
      'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=80'
    ],
    stock: 7, tags: ['featured', 'hot'], rating: 4.8, reviews: 67, views: 1200, wishlisted: 98
  },
  {
    id: 'p015', name: 'Yoga Mat Premium Non-Slip 6mm', category: 'sports',
    price: 299000, originalPrice: 449000, brand: 'Gaiam',
    description: 'Matras yoga premium 6mm berbahan TPE ramah lingkungan, anti-slip di kedua sisi, mudah dibersihkan, tersedia 8 warna pilihan.',
    images: [
      'https://images.unsplash.com/photo-1601925228520-e7f82756baa4?w=600&q=80',
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80'
    ],
    stock: 234, tags: ['new', 'flash-sale'], rating: 4.6, reviews: 423, views: 2800, wishlisted: 356
  },
  {
    id: 'p016', name: 'Dumbbell Set Adjustable 2-24kg', category: 'sports',
    price: 2499000, originalPrice: 3299000, brand: 'Bowflex',
    description: 'Dumbbell adjustable dengan mekanisme putar dial, menggantikan 15 pasang dumbbell, material baja premium, pegangan anti-slip ergonomis.',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80'
    ],
    stock: 34, tags: ['featured'], rating: 4.7, reviews: 156, views: 1800, wishlisted: 145
  },
  // HOME
  {
    id: 'p017', name: 'Blender Profesional 2000W Multi-Function', category: 'home',
    price: 899000, originalPrice: 1299000, brand: 'Philips',
    description: 'Blender profesional daya 2000W, 8 kecepatan + pulse, kapasitas 2L, pisau stainless steel bisa lepas untuk mudah dibersihkan.',
    images: [
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&q=80',
      'https://images.unsplash.com/photo-1622480916113-9000ac49b79b?w=600&q=80',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4e71?w=600&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80'
    ],
    stock: 89, tags: ['flash-sale', 'new'], rating: 4.5, reviews: 234, views: 2100, wishlisted: 178
  },
  {
    id: 'p018', name: 'Sofa L-Shape Minimalis Premium', category: 'home',
    price: 8999000, originalPrice: 12999000, brand: 'IKEA',
    description: 'Sofa L-shape modern berbahan beludru premium, rangka kayu solid, busa high-density 30D, tersedia 6 pilihan warna, mudah dirakit.',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80'
    ],
    stock: 15, tags: ['featured', 'hot'], rating: 4.6, reviews: 89, views: 1400, wishlisted: 112
  },
  {
    id: 'p019', name: 'Air Purifier HEPA 13 Smart 360°', category: 'home',
    price: 2799000, originalPrice: 3999000, brand: 'Xiaomi',
    description: 'Air purifier dengan filter HEPA 13 true, CADR 450m³/h, sensor PM2.5, kontrol via app, mode auto & sleep, cocok ruangan 40m².',
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
      'https://images.unsplash.com/photo-1612810806546-5c1b3e1e0d1e?w=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      'https://images.unsplash.com/photo-1631194758628-71ec7c35137e?w=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
    ],
    stock: 56, tags: ['new', 'featured'], rating: 4.7, reviews: 178, views: 2200, wishlisted: 189
  },
  // BOOKS
  {
    id: 'p020', name: 'The Art of Thinking Clearly (Terjemahan)', category: 'books',
    price: 119000, originalPrice: 159000, brand: 'Gramedia Pustaka',
    description: 'Buku bestseller internasional karya Rolf Dobelli. 99 cara berpikir yang bisa menjebak Anda - dan cara menghindarinya. Edisi revisi 2024.',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80'
    ],
    stock: 445, tags: ['featured', 'new'], rating: 4.8, reviews: 567, views: 3200, wishlisted: 445
  },
  {
    id: 'p021', name: 'Atomic Habits - Membangun Kebiasaan', category: 'books',
    price: 109000, originalPrice: null, brand: 'Gramedia Pustaka',
    description: 'Buku self-improvement #1 bestseller. Strategi terbukti membangun kebiasaan baik dan menghilangkan kebiasaan buruk. Karya James Clear.',
    images: [
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80',
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80',
      'https://images.unsplash.com/photo-1490633874781-1c63cc424610?w=600&q=80',
      'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=600&q=80',
      'https://images.unsplash.com/photo-1476275466078-4cad320bc29b?w=600&q=80'
    ],
    stock: 890, tags: ['hot', 'flash-sale'], rating: 4.9, reviews: 1203, views: 6700, wishlisted: 987
  },
  // FOOD
  {
    id: 'p022', name: 'Kopi Arabika Single Origin Gayo 500g', category: 'food',
    price: 189000, originalPrice: 249000, brand: 'Tanamera Coffee',
    description: 'Kopi arabika premium dari dataran tinggi Gayo, Aceh. Proses washed, roast level medium, tasting notes: floral, citrus, dark chocolate.',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80'
    ],
    stock: 234, tags: ['featured', 'new'], rating: 4.8, reviews: 345, views: 2800, wishlisted: 267
  },
  {
    id: 'p023', name: 'Dark Chocolate Artisan 72% Cacao', category: 'food',
    price: 89000, originalPrice: 129000, brand: 'KitKat Luxe',
    description: 'Cokelat dark premium 72% cacao, single origin Madagascar, tanpa pemanis buatan, bebas gluten. Hadir dalam kemasan gift box mewah.',
    images: [
      'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=80',
      'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80',
      'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&q=80',
      'https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=600&q=80',
      'https://images.unsplash.com/photo-1607920592519-bab2a80efd53?w=600&q=80'
    ],
    stock: 156, tags: ['flash-sale', 'new'], rating: 4.6, reviews: 234, views: 1900, wishlisted: 198
  },
  // TOYS
  {
    id: 'p024', name: 'LEGO Technic Ferrari Daytona SP3', category: 'toys',
    price: 3499000, originalPrice: 4199000, brand: 'LEGO',
    description: 'Set LEGO Technic edisi spesial Ferrari Daytona SP3 - 3778 keping, skala 1:8, detail mesin V12 berfungsi, hanya untuk 18+ tahun.',
    images: [
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&q=80',
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
      'https://images.unsplash.com/photo-1608346128025-1896b97a6fa7?w=600&q=80',
      'https://images.unsplash.com/photo-1615760134953-e04e8d81f6a6?w=600&q=80',
      'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?w=600&q=80'
    ],
    stock: 25, tags: ['featured', 'hot'], rating: 4.9, reviews: 145, views: 2300, wishlisted: 234
  },
  {
    id: 'p025', name: 'Drone DJI Mini 4 Pro 4K HDR', category: 'toys',
    price: 9999000, originalPrice: 12999000, brand: 'DJI',
    description: 'Drone ringan <249g, kamera 4K/60fps HDR, gimbal 3-axis, jangkauan 20km, Obstacle Sensing 360°, baterai 34 menit terbang.',
    images: [
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80',
      'https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=600&q=80',
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80',
      'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=600&q=80',
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&q=80'
    ],
    stock: 18, tags: ['new', 'featured'], rating: 4.8, reviews: 89, views: 1700, wishlisted: 167
  },
  // MORE PRODUCTS
  {
    id: 'p026', name: 'Headphone Over-Ear Studio Pro', category: 'electronics',
    price: 2299000, originalPrice: 3099000, brand: 'Audio-Technica',
    description: 'Headphone studio monitor dengan driver 45mm, impedansi 35Ω, respons frekuensi 15Hz-28kHz, kabel detachable 3m, nyaman untuk mixing.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&q=80',
      'https://images.unsplash.com/photo-1524678714210-9917a6c619c2?w=600&q=80'
    ],
    stock: 43, tags: ['featured', 'new'], rating: 4.7, reviews: 234, views: 2100, wishlisted: 178
  },
  {
    id: 'p027', name: 'Kaos Polos Cotton Combed 30s Premium', category: 'fashion',
    price: 89000, originalPrice: null, brand: 'Brand Lokal',
    description: 'Kaos polos bahan cotton combed 30s, gramasi 180gsm, adem, tidak mudah bau, tersedia 20 pilihan warna, S-3XL.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
      'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=600&q=80'
    ],
    stock: 890, tags: ['new', 'flash-sale'], rating: 4.4, reviews: 789, views: 4500, wishlisted: 534
  },
  {
    id: 'p028', name: 'Serum Retinol Anti-Aging 0.3%', category: 'beauty',
    price: 299000, originalPrice: 449000, brand: 'Paula\'s Choice',
    description: 'Serum retinol 0.3% dengan hyaluronic acid, niacinamide, dan peptida. Efektif mengurangi kerutan, meratakan tone kulit, dan meremajakan.',
    images: [
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=600&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
      'https://images.unsplash.com/photo-1567721913486-6585f069b3b5?w=600&q=80'
    ],
    stock: 145, tags: ['featured', 'flash-sale'], rating: 4.8, reviews: 445, views: 3800, wishlisted: 389
  },
  {
    id: 'p029', name: 'Protein Whey Isolate Chocolate 2kg', category: 'sports',
    price: 799000, originalPrice: 999000, brand: 'Optimum Nutrition',
    description: 'Whey protein isolate 90% protein, bebas laktosa, rendah gula dan lemak, tersedia 6 varian rasa, 60 servings per pack.',
    images: [
      'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&q=80',
      'https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=600&q=80',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80'
    ],
    stock: 123, tags: ['featured', 'new'], rating: 4.6, reviews: 356, views: 2700, wishlisted: 234
  },
  {
    id: 'p030', name: 'Mie Instan Ramen Premium Box 24pcs', category: 'food',
    price: 249000, originalPrice: 319000, brand: 'Samyang',
    description: 'Box 24 bungkus mie ramen premium level pedas, kuah rich umami, dilengkapi seasoning pack dan minyak bawang. Cocok untuk pengiriman.',
    images: [
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80',
      'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=600&q=80',
      'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&q=80',
      'https://images.unsplash.com/photo-1565299715199-866c917206bb?w=600&q=80'
    ],
    stock: 567, tags: ['hot', 'flash-sale'], rating: 4.5, reviews: 678, views: 4200, wishlisted: 445
  }
];

const SEED_BANNERS = [
  {
    id: 'b001', title: 'Mega Sale 12.12', subtitle: 'Diskon hingga 70% untuk semua kategori!',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80',
    color: 'linear-gradient(135deg, #6C63FF 0%, #3DC2FF 100%)',
    btnText: 'Belanja Sekarang', btnLink: 'catalog', tag: '🔥 MEGA SALE'
  },
  {
    id: 'b002', title: 'Koleksi Fashion Terbaru', subtitle: 'Style modern untuk pria & wanita',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80',
    color: 'linear-gradient(135deg, #FF6584 0%, #FF8FAB 100%)',
    btnText: 'Lihat Koleksi', btnLink: 'catalog?cat=fashion', tag: '✨ NEW ARRIVAL'
  },
  {
    id: 'b003', title: 'Teknologi Terkini', subtitle: 'Gadget & elektronik premium terpercaya',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1200&q=80',
    color: 'linear-gradient(135deg, #12131A 0%, #2d3748 100%)',
    btnText: 'Eksplorasi', btnLink: 'catalog?cat=electronics', tag: '💎 PREMIUM PICKS'
  }
];

const SEED_VOUCHERS = [
  { id: 'v001', code: 'NEXSHOP10', type: 'percent', value: 10, minPurchase: 100000, description: 'Diskon 10%', expiry: '2025-12-31', active: true },
  { id: 'v002', code: 'HEMAT50K', type: 'nominal', value: 50000, minPurchase: 200000, description: 'Potongan Rp 50.000', expiry: '2025-12-31', active: true },
  { id: 'v003', code: 'ONGKIRGRATIS', type: 'freeship', value: 0, minPurchase: 50000, description: 'Gratis Ongkir', expiry: '2025-12-31', active: true },
  { id: 'v004', code: 'FLASH25', type: 'percent', value: 25, minPurchase: 500000, description: 'Diskon 25% Flash', expiry: '2025-12-31', active: true },
  { id: 'v005', code: 'NEWUSER30', type: 'percent', value: 30, minPurchase: 100000, description: 'Diskon 30% User Baru', expiry: '2025-12-31', active: true }
];

const SEED_REVIEWS = [
  { id: 'r001', productId: 'p001', userId: 'demo', userName: 'Andi S.', rating: 5, comment: 'Produk sangat bagus, sesuai deskripsi! Pengiriman cepat dan packing aman. Recommended seller!', date: '2025-01-15' },
  { id: 'r002', productId: 'p001', userId: 'demo2', userName: 'Siti R.', rating: 4, comment: 'Kualitas oke, layar jernih banget. Minus sedikit di baterai yang agak kurang tahan lama.', date: '2025-01-10' },
  { id: 'r003', productId: 'p002', userId: 'demo3', userName: 'Budi W.', rating: 5, comment: 'Gaming laptop terbaik yang pernah saya pakai! Performa luar biasa, tidak panas, layar keren.', date: '2025-01-08' },
  { id: 'r004', productId: 'p011', userId: 'demo4', userName: 'Dewi K.', rating: 5, comment: 'Hasilnya bagus banget! Kulit jadi lebih cerah dalam 2 minggu pemakaian. Sangat suka!', date: '2025-01-05' },
  { id: 'r005', productId: 'p011', userId: 'demo5', userName: 'Putri A.', rating: 4, comment: 'Produknya bagus, wanginya enak tidak menyengat. Kulit terasa lebih lembab dan cerah.', date: '2025-01-03' },
  { id: 'r006', productId: 'p020', userId: 'demo6', userName: 'Reza F.', rating: 5, comment: 'Buku yang sangat insightful! Banyak perspektif baru tentang bagaimana otak kita bekerja.', date: '2024-12-28' },
  { id: 'r007', productId: 'p007', userId: 'demo7', userName: 'Kevin M.', rating: 5, comment: 'Sepatu nyaman banget! Sudah dipakai lari 10K dan tidak ada keluhan. Highly recommend!', date: '2024-12-25' },
  { id: 'r008', productId: 'p022', userId: 'demo8', userName: 'Farid H.', rating: 5, comment: 'Kopinya enak banget! Aroma floral dan citrus yang khas. Sudah jadi langganan tetap.', date: '2024-12-20' },
  { id: 'r009', productId: 'p024', userId: 'demo9', userName: 'Hana P.', rating: 5, comment: 'Kado untuk anak sangat memuaskan! Kualitas LEGO premium, detail luar biasa.', date: '2024-12-18' },
  { id: 'r010', productId: 'p003', userId: 'demo10', userName: 'Yoga S.', rating: 4, comment: 'Sound quality bagus, ANC efektif. Agak kurang nyaman kalau dipakai lama karena telinga agak panas.', date: '2024-12-15' }
];

const SEED_ORDERS = [
  {
    id: 'ORD-2025-0001', userId: 'user@nexshop.id',
    items: [{ productId: 'p001', name: 'Smartphone Galaxy Ultra 15', price: 12999000, qty: 1, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&q=80' }],
    total: 12999000, status: 'delivered', date: '2025-01-10',
    address: { name: 'Pengguna Demo', phone: '085793793829', city: 'Kuningan', zip: '12345' }
  },
  {
    id: 'ORD-2026-0002', userId: 'user@nexshop.id',
    items: [
      { productId: 'p011', name: 'Skincare Set Vitamin C', price: 389000, qty: 2, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=100&q=80' },
      { productId: 'p013', name: 'Lipstik Matte 24H', price: 189000, qty: 1, image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2176?w=100&q=80' }
    ],
    total: 967000, status: 'shipped', date: '2026-01-08',
    address: { name: 'Pengguna Demo', phone: '081234567890', city: 'Bandung', zip: '40111' }
  },
  {
    id: 'ORD-2026-0003', userId: 'user@nexshop.id',
    items: [{ productId: 'p020', name: 'The Art of Thinking Clearly', price: 119000, qty: 1, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=100&q=80' }],
    total: 119000, status: 'processing', date: '2025-01-12',
    address: { name: 'Pengguna Demo', phone: '081234567890', city: 'Surabaya', zip: '60111' }
  },
  {
    id: 'ORD-2025-0004', userId: 'admin@nexshop.id',
    items: [{ productId: 'p022', name: 'Kopi Arabika Gayo 500g', price: 189000, qty: 3, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=100&q=80' }],
    total: 567000, status: 'delivered', date: '2025-01-05',
    address: { name: 'Admin NexShop', phone: '085793793829', city: 'Kuningan', zip: '10110' }
  },
  {
    id: 'ORD-2025-0005', userId: 'user@nexshop.id',
    items: [
      { productId: 'p007', name: 'Sneakers Running Air Max', price: 1599000, qty: 1, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&q=80' },
      { productId: 'p015', name: 'Yoga Mat Premium 6mm', price: 299000, qty: 1, image: 'https://images.unsplash.com/photo-1601925228520-e7f82756baa4?w=100&q=80' }
    ],
    total: 1898000, status: 'pending', date: '2025-01-14',
    address: { name: 'Pengguna Demo', phone: '081234567890', city: 'Yogyakarta', zip: '55122' }
  }
];

const SEED_USERS = [
  {
    id: 'u001', email: 'admin@nexshop.id', password: 'admin123',
    name: 'Admin NexShop', role: 'admin', phone: '085793793829',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    address: 'Jl. Raya Luragung No. 25, Kuningan', dob: '1990-01-01', joinDate: '2023-01-01'
  },
  {
    id: 'u002', email: 'user@nexshop.id', password: 'user123',
    name: 'Pengguna Demo', role: 'user', phone: '081234567890',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    address: 'Jl. Contoh No. 5, Bandung', dob: '1995-06-15', joinDate: '2024-01-01'
  }
];

const SEED_STORE_SETTINGS = {
  name: 'NexShop',
  whatsapp: '6285793793829',
  address: 'Jl.Raya Luragung No. 25, Kuningan  45581',
  description: 'Marketplace premium dengan ribuan produk berkualitas. Belanja mudah, aman, terpercaya.',
  logo: '',
  favicon: ''
};

const SEED_FAQS = [
  { q: 'Bagaimana cara melakukan pembelian di NexShop?', a: 'Pilih produk yang Anda inginkan, klik "Tambah ke Keranjang", lalu lanjutkan ke checkout. Isi data pengiriman dan pilih metode pembayaran.' },
  { q: 'Metode pembayaran apa saja yang tersedia?', a: 'Kami menerima transfer bank (BCA, BNI, Mandiri), e-wallet (GoPay, OVO, Dana), dan pembayaran di tempat (COD) untuk wilayah tertentu.' },
  { q: 'Berapa lama proses pengiriman?', a: 'Pengiriman reguler 2-5 hari kerja, express 1-2 hari kerja, dan same day untuk area tertentu. Semua pesanan dilengkapi nomor resi untuk tracking.' },
  { q: 'Apakah bisa melakukan retur produk?', a: 'Ya, kami menerima retur dalam 7 hari setelah produk diterima dengan kondisi produk masih dalam keadaan baik dan belum digunakan.' },
  { q: 'Bagaimana cara menggunakan voucher diskon?', a: 'Masukkan kode voucher pada kolom "Kode Voucher" di halaman checkout, lalu klik "Pakai". Diskon akan otomatis teraplikasi ke total belanja Anda.' },
  { q: 'Apakah data pribadi saya aman?', a: 'Kami menggunakan enkripsi SSL dan tidak pernah menjual data pribadi Anda kepada pihak ketiga. Baca kebijakan privasi kami untuk informasi lengkap.' },
  { q: 'Bagaimana cara melacak pesanan saya?', a: 'Login ke akun Anda, buka menu "Pesanan Saya". Di sana Anda bisa melihat status terkini dari semua pesanan beserta nomor resi pengiriman.' },
  { q: 'Apakah ada program referral atau affiliate?', a: 'Ya, kami memiliki program referral! Bagikan kode referral Anda dan dapatkan komisi untuk setiap pembelian yang berhasil melalui referral Anda.' }
];
