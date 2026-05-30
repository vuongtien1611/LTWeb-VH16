const fs = require('fs');

const db = JSON.parse(fs.readFileSync('./db.json', 'utf8'));

const targetProducts = [
  // Apple
  { name: 'iPhone 15 Pro Max', desc: 'Đỉnh cao công nghệ với khung Titan, chip A17 Pro và camera tele zoom 5x ấn tượng.', cat: 1, brand: 1 },
  { name: 'iPhone 15 Pro', desc: 'Thiết kế sang trọng, hiệu năng mạnh mẽ trong thân máy nhỏ gọn, dễ cầm nắm.', cat: 1, brand: 1 },
  { name: 'iPhone 15 Plus', desc: 'Màn hình lớn vượt trội, thời lượng pin "khủng" cho cả ngày dài sử dụng.', cat: 1, brand: 1 },
  { name: 'iPhone 15', desc: 'Trải nghiệm Dynamic Island thông minh, camera 48MP sắc nét, thiết kế hiện đại.', cat: 1, brand: 1 },
  { name: 'iPhone 14 Pro Max', desc: 'Màn hình Always-On rực rỡ, hiệu năng vẫn cực mạnh mẽ, đẳng cấp vượt thời gian.', cat: 1, brand: 1 },
  { name: 'iPhone 14 Pro', desc: 'Thiết kế Dynamic Island dẫn đầu xu hướng, camera chuyên nghiệp cho người sáng tạo.', cat: 1, brand: 1 },
  { name: 'iPhone 14 Plus', desc: 'Sự lựa chọn hoàn hảo cho người dùng thích màn hình lớn, pin trâu, giá thành hợp lý.', cat: 1, brand: 1 },
  { name: 'iPhone 14', desc: 'Sự cân bằng giữa hiệu năng và giá trị, đáp ứng tốt mọi nhu cầu cơ bản.', cat: 1, brand: 1 },
  { name: 'iPhone 13 Pro Max', desc: 'Siêu phẩm một thời với thời lượng pin cực "trâu" và màn hình 120Hz mượt mà.', cat: 1, brand: 1 },
  { name: 'iPhone 13 Pro', desc: 'Cấu hình mạnh mẽ, camera chụp đêm xuất sắc, thiết kế sang trọng bền bỉ.', cat: 1, brand: 1 },

  // Samsung
  { name: 'Galaxy S24 Ultra', desc: 'Siêu phẩm AI tích hợp bút S Pen, màn hình chống chói hàng đầu thế giới.', cat: 2, brand: 2 },
  { name: 'Galaxy S24+', desc: 'Hiệu năng AI thông minh, màn hình sống động, thiết kế tối giản tinh tế.', cat: 2, brand: 2 },
  { name: 'Galaxy S24', desc: 'Nhỏ gọn, quyền năng với các tính năng AI hỗ trợ công việc và giải trí.', cat: 2, brand: 2 },
  { name: 'Galaxy S23 Ultra', desc: 'Camera 200MP đột phá, hiệu năng ổn định, chuẩn mực của điện thoại Android.', cat: 2, brand: 2 },
  { name: 'Galaxy S21 Ultra', desc: 'Thiết kế camera độc lạ, màn hình sắc nét, giá thành cực tốt ở thời điểm hiện tại.', cat: 2, brand: 2 },
  { name: 'Z Fold 5', desc: 'Màn hình gập đa nhiệm như máy tính bảng, nâng tầm trải nghiệm làm việc di động.', cat: 2, brand: 2 },
  { name: 'Z Fold 4', desc: 'Thiết kế gập linh hoạt, bền bỉ, công cụ đắc lực cho người dùng bận rộn.', cat: 2, brand: 2 },
  { name: 'Z Flip 5', desc: 'Thiết kế thời trang, màn hình phụ tiện lợi, khẳng định cá tính người dùng.', cat: 2, brand: 2 },
  { name: 'Z Flip 4', desc: 'Nhỏ gọn, phong cách, dễ dàng bỏ túi, phù hợp với xu hướng thời trang.', cat: 2, brand: 2 },

  // Oppo
  { name: 'Find X7 Ultra', desc: 'Camera "bá đạo" với cảm biến lớn, chụp ảnh chân dung xóa phông tự nhiên.', cat: 3, brand: 3 },
  { name: 'Find X7', desc: 'Flagship cấu hình mạnh, thiết kế phá cách, màn hình siêu mượt.', cat: 3, brand: 3 },
  { name: 'Find X6 Pro', desc: 'Khả năng chụp ảnh thiếu sáng ấn tượng, hoàn thiện cao cấp từ da và kim loại.', cat: 3, brand: 3 },
  { name: 'Find X6', desc: 'Thiết kế sang trọng, tối ưu trải nghiệm cầm nắm và khả năng chụp ảnh hàng ngày.', cat: 3, brand: 3 },
  { name: 'Find X5 Pro', desc: 'Vẻ đẹp tương lai với mặt lưng gốm nguyên khối, hiệu năng ổn định.', cat: 3, brand: 3 },
  { name: 'Find X5', desc: 'Điện thoại thời thượng, camera hỗ trợ AI giúp ảnh chụp tươi sáng tự nhiên.', cat: 3, brand: 3 },
  { name: 'Find X3 Pro', desc: 'Thiết kế nguyên khối độc đáo, màn hình hiển thị màu sắc chính xác nhất.', cat: 3, brand: 3 },
  { name: 'N3 Fold', desc: 'Trải nghiệm gập không nếp gấp, đa nhiệm mượt mà, camera chất lượng cao.', cat: 3, brand: 3 },
  { name: 'N3 Flip', desc: 'Điện thoại gập "vỏ sò" thời trang, camera chụp chân dung cực đẹp.', cat: 3, brand: 3 },
  { name: 'N2 Fold', desc: 'Màn hình gập mở rộng không gian giải trí, máy nhẹ, linh hoạt.', cat: 3, brand: 3 },

  // Realme
  { name: 'GT 5 Pro', desc: 'Hiệu năng "thú dữ" với chip Snapdragon mới nhất, sạc siêu tốc cho game thủ.', cat: 4, brand: 4 },
  { name: 'GT 5', desc: 'Máy mạnh, giá tốt, tối ưu hoàn hảo cho các tác vụ chơi game nặng.', cat: 4, brand: 4 },
  { name: 'GT Neo 6 SE', desc: 'Công nghệ màn hình cực sáng, cấu hình cao trong phân khúc tầm trung.', cat: 4, brand: 4 },
  { name: 'GT Neo 5', desc: 'Sạc siêu tốc 240W thần thánh, đầy pin chỉ trong vài phút.', cat: 4, brand: 4 },
  { name: 'GT Master Edition', desc: 'Thiết kế lấy cảm hứng từ vali du lịch, độc đáo và đầy nghệ thuật.', cat: 4, brand: 4 },
  { name: '12 Pro+', desc: 'Camera tiềm vọng xuất sắc, thiết kế sang trọng như flagship giá cao.', cat: 4, brand: 4 },

  // Vivo
  { name: 'X100 Pro', desc: 'Hợp tác cùng ZEISS, camera chụp cận cảnh và chân dung đỉnh cao.', cat: 5, brand: 5 },
  { name: 'X100', desc: 'Hiệu năng mượt mà, thiết kế sang trọng, camera chụp đêm ấn tượng.', cat: 5, brand: 5 },
  { name: 'X90 Pro+', desc: 'Siêu phẩm nhiếp ảnh di động, chi tiết ảnh sắc nét đến kinh ngạc.', cat: 5, brand: 5 },
  { name: 'X90 Pro', desc: 'Sự kết hợp hoàn hảo giữa camera chuyên nghiệp và thiết kế bền bỉ.', cat: 5, brand: 5 },
  { name: 'X90', desc: 'Màn hình hiển thị rực rỡ, máy mỏng nhẹ, sang trọng.', cat: 5, brand: 5 },
  { name: 'X80 Pro', desc: 'Flagship đa dụng, chụp ảnh đẹp trong mọi điều kiện ánh sáng.', cat: 5, brand: 5 },
  { name: 'X80', desc: 'Điện thoại thiết kế ấn tượng, khả năng quay phim chống rung tuyệt vời.', cat: 5, brand: 5 },
  { name: 'X70 Pro+', desc: 'Đẳng cấp nhiếp ảnh di động, công nghệ chống rung gimbal đặc trưng.', cat: 5, brand: 5 },
  { name: 'X70 Pro', desc: 'Mỏng nhẹ, camera chụp chân dung xóa phông cực chuẩn.', cat: 5, brand: 5 },
  { name: 'X70', desc: 'Thiết kế thời trang, tối ưu hóa camera cho người dùng trẻ.', cat: 5, brand: 5 },
  { name: 'V30 Pro', desc: 'Camera "ánh sáng vòng" độc quyền, chụp chân dung studio cực dễ dàng.', cat: 5, brand: 5 }
];

let availableProducts = [...db.products];
let newProducts = [];
let notFound = [];

targetProducts.forEach((target, index) => {
  let matchIndex = availableProducts.findIndex(p => p.name.toLowerCase() === target.name.toLowerCase());
  
  if (matchIndex === -1) {
     matchIndex = availableProducts.findIndex(p => {
       const lowerName = p.name.toLowerCase();
       const targetLower = target.name.toLowerCase();
       return lowerName.startsWith(targetLower + ' ') || lowerName.startsWith(targetLower + '(');
     });
  }
  
  if (matchIndex === -1) {
      matchIndex = availableProducts.findIndex(p => p.name.toLowerCase().startsWith(target.name.toLowerCase()));
  }

  // To catch cases like "Samsung Galaxy S24 Ultra" where target is "Galaxy S24 Ultra"
  if (matchIndex === -1) {
      matchIndex = availableProducts.findIndex(p => p.name.toLowerCase().includes(target.name.toLowerCase()));
  }

  if (matchIndex !== -1) {
    let found = {...availableProducts[matchIndex]}; // copy
    availableProducts.splice(matchIndex, 1); // remove
    
    found.name = target.name;
    found.shortDescription = target.desc;
    found.id = index + 1;
    found.categoryId = target.cat;
    found.brandId = target.brand;
    // ensure slug matches new name
    found.slug = target.name.toLowerCase().replace(/ /g, '-').replace(/\+/g, '-plus');
    newProducts.push(found);
  } else {
    newProducts.push({
      id: index + 1,
      name: target.name,
      slug: target.name.toLowerCase().replace(/ /g, '-').replace(/\+/g, '-plus'),
      categoryId: target.cat,
      brandId: target.brand,
      thumbnail: "https://via.placeholder.com/600?text=" + encodeURIComponent(target.name),
      shortDescription: target.desc,
      articleId: index + 1,
      viewCount: 100,
      soldCount: 10,
      ratingAverage: 4.5,
      totalReviews: 10,
      isFeatured: false,
      isDeleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    notFound.push(target.name);
  }
});

console.log("Not found in original (created defaults):", notFound);

db.products = newProducts;
fs.writeFileSync('./db.json', JSON.stringify(db, null, 2), 'utf8');
console.log(`Updated db.json with ${newProducts.length} products.`);
