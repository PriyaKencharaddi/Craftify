// All product images reference LOCAL files under /public/images/products/.
// If a file is missing at runtime, ProductCard's onError handler shows the
// neutral placeholder at /images/products/placeholder.jpg instead.
// See IMAGES_NEEDED.md at the project root for the full download checklist.

export const CAMPAIGN_IMAGES: Record<string, string> = {
  'cmp-01': '/images/products/chanderi-silk-saree-ai.png',
  'cmp-02': '/images/products/blue-pottery-vase-ai.png',
  'cmp-03': '/images/products/assam-bamboo-workshop-ai.png',
  'cmp-04': '/images/products/madhubani-painting-ai.png',
  'cmp-05': '/images/products/kutch-rogan-painting-ai.png',
  'cmp-06': '/images/products/swamimalai-brass-diya-ai.png',
  'cmp-07': '/images/products/saharanpur-wood-carving-ai.png',
  'cmp-08': '/images/products/kolhapuri-leather-sandals-ai.png',
  'cmp-09': '/images/products/pashmina-shawl-ai.png',
  'cmp-10': '/images/products/pochampally-ikat-saree-ai.png',
  'cmp-11': '/images/products/aranmula-metal-mirror-ai.png',
  'cmp-12': '/images/products/thanjavur-painting-ai.png',
  'cmp-13': '/images/products/bastar-dhokra-brass-figurine-ai.png',
  'cmp-14': '/images/products/channapatna-wooden-toy-set-ai.png',
  'cmp-15': '/images/products/banarasi-silk-saree-ai.png',
  'cmp-16': '/images/products/patan-patola-silk-scarf-ai.png',
};

export const PRODUCT_IMAGES: Record<string, string> = {
  // 1. Pashmina Shawl – Jammu & Kashmir – Srinagar
  'prd-01': '/images/products/pashmina-shawl-ai.png',
  'pashmina-shawl': '/images/products/pashmina-shawl-ai.png',

  // 2. Papier-Mâché Keepsake Box – Jammu & Kashmir – Srinagar
  'prd-02': '/images/products/papier-mache-keepsake-box-ai.png',
  'papier-mache-keepsake-box': '/images/products/papier-mache-keepsake-box-ai.png',

  // 3. Kullu Woollen Shawl – Himachal Pradesh – Kullu
  'prd-03': '/images/products/kullu-woollen-shawl-ai.png',
  'kullu-woollen-shawl': '/images/products/kullu-woollen-shawl-ai.png',

  // 4. Kangra Miniature Painting – Himachal Pradesh – Kangra
  'prd-04': '/images/products/kangra-miniature-painting-ai.png',
  'kangra-miniature-painting': '/images/products/kangra-miniature-painting-ai.png',

  // 5. Phulkari Dupatta – Punjab – Patiala
  'prd-05': '/images/products/phulkari-dupatta-ai.png',
  'phulkari-dupatta': '/images/products/phulkari-dupatta-ai.png',

  // 6. Panipat Khes Cotton Throw – Haryana – Panipat
  'prd-06': '/images/products/panipat-khes-cotton-throw-ai.png',
  'panipat-khes-cotton-throw': '/images/products/panipat-khes-cotton-throw-ai.png',

  // 7. Aipan Art Wall Frame – Uttarakhand – Almora
  'prd-07': '/images/products/aipan-art-wall-frame-ai.png',
  'aipan-art-wall-frame': '/images/products/aipan-art-wall-frame-ai.png',

  // 8. Banarasi Silk Saree – Uttar Pradesh – Varanasi
  'prd-08': '/images/products/banarasi-silk-saree-ai.png',
  'banarasi-silk-saree': '/images/products/banarasi-silk-saree-ai.png',

  // 9. Chikankari Kurta – Uttar Pradesh – Lucknow
  'prd-09': '/images/products/chikankari-kurta-ai.png',
  'chikankari-kurta': '/images/products/chikankari-kurta-ai.png',

  // 10. Blue Pottery Vase – Rajasthan – Jaipur
  'prd-10': '/images/products/blue-pottery-vase-ai.png',
  'blue-pottery-vase': '/images/products/blue-pottery-vase-ai.png',

  // 11. Sanganeri Block-Printed Bedsheet – Rajasthan – Sanganer, Jaipur
  'prd-11': '/images/products/sanganeri-block-printed-bedsheet-ai.png',
  'sanganeri-block-printed-bedsheet': '/images/products/sanganeri-block-printed-bedsheet-ai.png',

  // 12. Patan Patola Silk Scarf – Gujarat – Patan
  'prd-12': '/images/products/patan-patola-silk-scarf-ai.png',
  'patan-patola-silk-scarf': '/images/products/patan-patola-silk-scarf-ai.png',

  // 13. Kutch Embroidered Wall Hanging – Gujarat – Bhuj, Kutch
  'prd-13': '/images/products/kutch-embroidered-wall-hanging-ai.png',
  'kutch-embroidered-wall-hanging': '/images/products/kutch-embroidered-wall-hanging-ai.png',

  // 14. Paithani Silk Saree – Maharashtra – Paithan
  'prd-14': '/images/products/paithani-silk-saree-ai.png',
  'paithani-silk-saree': '/images/products/paithani-silk-saree-ai.png',

  // 15. Warli Painting on Cloth – Maharashtra – Palghar
  'prd-15': '/images/products/warli-painting-on-cloth-ai.png',
  'warli-painting-on-cloth': '/images/products/warli-painting-on-cloth-ai.png',

  // 16. Channapatna Wooden Toy Set – Karnataka – Channapatna
  'prd-16': '/images/products/channapatna-wooden-toy-set-ai.png',
  'channapatna-wooden-toy-set': '/images/products/channapatna-wooden-toy-set-ai.png',

  // 17. Bidriware Jewellery Box – Karnataka – Bidar
  'prd-17': '/images/products/bidriware-jewellery-box-ai.png',
  'bidriware-jewellery-box': '/images/products/bidriware-jewellery-box-ai.png',

  // 18. Aranmula Metal Mirror – Kerala – Aranmula
  'prd-18': '/images/products/aranmula-metal-mirror-ai.png',
  'aranmula-metal-mirror': '/images/products/aranmula-metal-mirror-ai.png',

  // 19. Kasavu Cotton Saree – Kerala – Kuthampully
  'prd-19': '/images/products/kasavu-cotton-saree-ai.png',
  'kasavu-cotton-saree': '/images/products/kasavu-cotton-saree-ai.png',

  // 20. Kanchipuram Silk Saree – Tamil Nadu – Kanchipuram
  'prd-20': '/images/products/kanchipuram-silk-saree-ai.png',
  'kanchipuram-silk-saree': '/images/products/kanchipuram-silk-saree-ai.png',

  // 21. Thanjavur Painting – Tamil Nadu – Thanjavur
  'prd-21': '/images/products/thanjavur-painting-ai.png',
  'thanjavur-painting': '/images/products/thanjavur-painting-ai.png',

  // 22. Kondapalli Wooden Toys – Andhra Pradesh – Kondapalli
  'prd-22': '/images/products/kondapalli-wooden-toys-ai.png',
  'kondapalli-wooden-toys': '/images/products/kondapalli-wooden-toys-ai.png',

  // 23. Kalamkari Cotton Dupatta – Andhra Pradesh – Machilipatnam
  'prd-23': '/images/products/kalamkari-cotton-dupatta-ai.png',
  'kalamkari-cotton-dupatta': '/images/products/kalamkari-cotton-dupatta-ai.png',

  // 24. Pochampally Ikat Saree – Telangana – Bhoodan Pochampally
  'prd-24': '/images/products/pochampally-ikat-saree-ai.png',
  'pochampally-ikat-saree': '/images/products/pochampally-ikat-saree-ai.png',

  // 25. Pattachitra Scroll Painting – Odisha – Raghurajpur
  'prd-25': '/images/products/pattachitra-scroll-painting-ai.png',
  'pattachitra-scroll-painting': '/images/products/pattachitra-scroll-painting-ai.png',

  // 26. Sambalpuri Ikat Saree – Odisha – Sambalpur
  'prd-26': '/images/products/sambalpuri-ikat-saree-ai.png',
  'sambalpuri-ikat-saree': '/images/products/sambalpuri-ikat-saree-ai.png',

  // 27. Kantha Stitch Stole – West Bengal – Bolpur, Birbhum
  'prd-27': '/images/products/kantha-stitch-stole-ai.png',
  'kantha-stitch-stole': '/images/products/kantha-stitch-stole-ai.png',

  // 28. Bishnupur Terracotta Horse – West Bengal – Bishnupur
  'prd-28': '/images/products/bishnupur-terracotta-horse-ai.png',
  'bishnupur-terracotta-horse': '/images/products/bishnupur-terracotta-horse-ai.png',

  // 29. Madhubani Painting – Bihar – Madhubani
  'prd-29': '/images/products/madhubani-painting-ai.png',
  'madhubani-painting': '/images/products/madhubani-painting-ai.png',

  // 30. Chanderi Silk Saree – Madhya Pradesh – Chanderi
  'prd-30': '/images/products/chanderi-silk-saree-ai.png',
  'chanderi-silk-saree': '/images/products/chanderi-silk-saree-ai.png',

  // 31. Gond Art Canvas – Madhya Pradesh – Dindori
  'prd-31': '/images/products/gond-art-canvas-ai.png',
  'gond-art-canvas': '/images/products/gond-art-canvas-ai.png',

  // 32. Bastar Dhokra Brass Figurine – Chhattisgarh – Kondagaon
  'prd-32': '/images/products/bastar-dhokra-brass-figurine-ai.png',
  'bastar-dhokra-brass-figurine': '/images/products/bastar-dhokra-brass-figurine-ai.png',

  // 33. Muga Silk Mekhela Chador – Assam – Sualkuchi
  'prd-33': '/images/products/muga-silk-mekhela-chador-ai.png',
  'muga-silk-mekhela-chador': '/images/products/muga-silk-mekhela-chador-ai.png',

  // 34. Cane and Bamboo Japi Hat – Assam – Nalbari
  'prd-34': '/images/products/cane-and-bamboo-japi-hat-ai.png',
  'cane-and-bamboo-japi-hat': '/images/products/cane-and-bamboo-japi-hat-ai.png',

  // 35. Longpi Black Pottery Bowl – Manipur – Ukhrul
  'prd-35': '/images/products/longpi-black-pottery-bowl-ai.png',
  'longpi-black-pottery-bowl': '/images/products/longpi-black-pottery-bowl-ai.png',

  // 36. Naga Handwoven Shawl – Nagaland – Kohima
  'prd-36': '/images/products/naga-handwoven-shawl-ai.png',
  'naga-handwoven-shawl': '/images/products/naga-handwoven-shawl-ai.png',

  // 37. Mizo Puanchei Wrap – Mizoram – Aizawl
  'prd-37': '/images/products/mizo-puanchei-wrap-ai.png',
  'mizo-puanchei-wrap': '/images/products/mizo-puanchei-wrap-ai.png',

  // 38. Sikkimese Thangka Painting – Sikkim – Gangtok
  'prd-38': '/images/products/sikkimese-thangka-painting-ai.png',
  'sikkimese-thangka-painting': '/images/products/sikkimese-thangka-painting-ai.png',

  // 39. Monpa Handmade Paper Journal – Arunachal Pradesh – Tawang
  'prd-39': '/images/products/monpa-handmade-paper-journal-ai.png',
  'monpa-handmade-paper-journal': '/images/products/monpa-handmade-paper-journal-ai.png',

  // 40. Changthangi Pashmina Stole – Ladakh – Leh
  'prd-40': '/images/products/changthangi-pashmina-stole-ai.png',
  'changthangi-pashmina-stole': '/images/products/changthangi-pashmina-stole-ai.png',
};
