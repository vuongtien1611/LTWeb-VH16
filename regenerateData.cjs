const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
let data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Initialize missing arrays if they don't exist
const arrays = ['users', 'addresses', 'coupons', 'categories', 'products', 'variants', 'carts', 'orders', 'orderItems', 'payments', 'transactions', 'stockLogs', 'orderStatusLogs', 'banners', 'recentViews', 'productImages', 'productSpecifications', 'productArticles'];
arrays.forEach(arr => {
  if (!data[arr]) data[arr] = [];
});

function getMaxId(arr) {
  if (!arr || arr.length === 0) return 0;
  return Math.max(...arr.map(i => Number(i.id) || 0));
}

// Add new categories if not exist
const newCats = ['Oppo', 'Samsung', 'Realme', 'Vivo'];
let cId = getMaxId(data.categories);
newCats.forEach(name => {
    if (!data.categories.find(c => c.name === name)) {
        cId++;
        data.categories.push({
            id: cId,
            name: name,
            slug: name.toLowerCase(),
            image: "https://cdn.tgdd.vn/Products/Images/42/305658/samsung-galaxy-s23-5g-tim-thumb-600x600.jpg",
            status: "ACTIVE"
        });
    }
});

let pId = getMaxId(data.products);
let vId = getMaxId(data.variants);
let oId = getMaxId(data.orders);
let oiId = getMaxId(data.orderItems);
let imgId = getMaxId(data.productImages);

data.categories.forEach(cat => {
    const existingCount = data.products.filter(p => p.categoryId === cat.id).length;
    const needed = 50 - existingCount;
    
    for (let i = 0; i < needed; i++) {
        pId++;
        data.products.push({
            id: pId,
            name: `${cat.name} Series ${Math.floor(Math.random() * 100)} - Bản ${pId}`,
            slug: `${cat.slug}-series-ban-${pId}`,
            categoryId: cat.id,
            brandId: 1, // default
            thumbnail: cat.image,
            shortDescription: "Sản phẩm chính hãng",
            ratingAverage: 4.8,
            totalReviews: Math.floor(Math.random() * 100),
            status: "ACTIVE",
            isFeatured: true,
            createdAt: new Date().toISOString()
        });

        vId++;
        data.variants.push({
            id: vId,
            productId: pId,
            color: "Đen",
            storage: "128GB",
            price: 10000000 + Math.floor(Math.random() * 5000000),
            oldPrice: 16000000,
            stock: Math.floor(Math.random() * 50) + 10,
            reservedStock: 0,
            minThreshold: 5,
            image: cat.image,
            status: "ACTIVE"
        });
    }
});

fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
console.log("Regenerated database successfully!");
