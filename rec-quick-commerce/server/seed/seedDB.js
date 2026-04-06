const mongoose = require('mongoose');
const Shop = require('../models/Shop');
const Product = require('../models/Product');
const Student = require('../models/Student');
const shops = require('./shops.json');
const students = require('./students.json');

const MONGO_URI = 'mongodb://127.0.0.1:27017/rec_quick_commerce';

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  await Shop.deleteMany();
  await Product.deleteMany();
  await Student.deleteMany();

  const insertedShops = await Shop.insertMany(shops);
  console.log('Shops seeded:', insertedShops.length);

  const recMartId    = insertedShops[0]._id;  // REC MART
  const recCafeId    = insertedShops[1]._id;  // REC CAFE
  const recHutId     = insertedShops[2]._id;  // REC HUT
  const recCoffeeId  = insertedShops[3]._id;  // REC COFFEE SHOP

  const allProducts = [

    // ── REC MART ──
    { shopId: recMartId, name: 'Kitkat', price: 20, category: 'CHOCOLATES', isVeg: true, inStock: true, description: 'Crispy wafer chocolate bar' },
    { shopId: recMartId, name: 'Snickers', price: 30, category: 'CHOCOLATES', isVeg: false, inStock: true, description: 'Peanut caramel chocolate' },
    { shopId: recMartId, name: 'Lays Classic', price: 10, category: 'CHIPS', isVeg: true, inStock: true, description: 'Salted potato chips' },
    { shopId: recMartId, name: 'Lays Masala', price: 20, category: 'CHIPS', isVeg: true, inStock: true, description: 'Spicy masala chips' },
    { shopId: recMartId, name: 'Lipton Ice Tea', price: 20, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Chilled lemon ice tea' },
    { shopId: recMartId, name: 'Bounce Biscuit', price: 9, category: 'BISCUITS', isVeg: true, inStock: true, description: 'Chocolate cream biscuit' },
    { shopId: recMartId, name: 'Parle-G', price: 5, category: 'BISCUITS', isVeg: true, inStock: true, description: 'Classic glucose biscuit' },
    { shopId: recMartId, name: 'Winkies Love Bites', price: 20, category: 'CAKES', isVeg: true, inStock: true, description: 'Mini cream cakes' },
    { shopId: recMartId, name: 'Nescafe Intense', price: 45, category: 'ESSENTIALS', isVeg: true, inStock: true, description: 'Instant coffee sachets' },
    { shopId: recMartId, name: 'Groundnut Bar', price: 5, category: 'ESSENTIALS', isVeg: true, inStock: true, description: 'Peanut energy bar' },
    { shopId: recMartId, name: 'Bauli Moonfills', price: 22, category: 'CAKES', isVeg: true, inStock: true, description: 'Filled cream snack cake' },
    { shopId: recMartId, name: 'Frelish Mango Lassi', price: 60, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Fresh mango yoghurt drink' },

    // ── REC CAFE ──
    { shopId: recCafeId, name: 'Chocolate Lava Cake', price: 120, category: 'CAKES', isVeg: true, inStock: true, description: 'Warm molten chocolate cake' },
    { shopId: recCafeId, name: 'Cold Brew Coffee', price: 85, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Slow-steeped cold coffee' },
    { shopId: recCafeId, name: 'Butter Cookies', price: 45, category: 'BISCUITS', isVeg: true, inStock: true, description: 'Crispy homestyle butter cookies' },
    { shopId: recCafeId, name: 'Artisan Dark Chocolate', price: 150, category: 'CHOCOLATES', isVeg: true, inStock: true, description: '70% dark chocolate bar' },
    { shopId: recCafeId, name: 'Fruit Cake', price: 95, category: 'CAKES', isVeg: true, inStock: true, description: 'Moist fruit-filled cake slice' },
    { shopId: recCafeId, name: 'Potato Chips', price: 30, category: 'CHIPS', isVeg: true, inStock: true, description: 'Crispy salted chips' },
    { shopId: recCafeId, name: 'Blueberry Smoothie', price: 60, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Fresh blueberry blend' },
    { shopId: recCafeId, name: 'Iced Latte', price: 75, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Espresso over cold milk' },
    { shopId: recCafeId, name: 'Nutty Brownie', price: 60, category: 'CAKES', isVeg: true, inStock: true, description: 'Fudgy brownie with nuts' },
    { shopId: recCafeId, name: 'Choco Muffin', price: 30, category: 'CAKES', isVeg: true, inStock: true, description: 'Soft chocolate muffin' },
    { shopId: recCafeId, name: 'Fudgy Brownie', price: 55, category: 'CAKES', isVeg: true, inStock: true, description: 'Dense chocolate brownie' },
    { shopId: recCafeId, name: 'Greek Yoghurt', price: 50, category: 'ESSENTIALS', isVeg: true, inStock: true, description: 'Creamy fresh Greek yoghurt' },

    // ── REC HUT ──
    { shopId: recHutId, name: 'Veg Burger', price: 60, category: 'BURGERS', isVeg: true, inStock: true, description: 'Crispy veg patty burger' },
    { shopId: recHutId, name: 'Chicken Burger', price: 90, category: 'BURGERS', isVeg: false, inStock: true, description: 'Juicy chicken burger' },
    { shopId: recHutId, name: 'Veg Roll', price: 50, category: 'ROLLS', isVeg: true, inStock: true, description: 'Paneer tikka roll' },
    { shopId: recHutId, name: 'Egg Roll', price: 40, category: 'ROLLS', isVeg: false, inStock: true, description: 'Egg and veggie roll' },
    { shopId: recHutId, name: 'French Fries', price: 60, category: 'SNACKS', isVeg: true, inStock: true, description: 'Crispy golden fries' },
    { shopId: recHutId, name: 'Puff Pastry', price: 20, category: 'SNACKS', isVeg: true, inStock: true, description: 'Flaky baked puff' },
    { shopId: recHutId, name: 'Samosa (2pc)', price: 20, category: 'SNACKS', isVeg: true, inStock: true, description: 'Crispy fried samosas' },
    { shopId: recHutId, name: 'Veg Sandwich', price: 45, category: 'SANDWICHES', isVeg: true, inStock: true, description: 'Grilled veg sandwich' },
    { shopId: recHutId, name: 'Chicken Sandwich', price: 70, category: 'SANDWICHES', isVeg: false, inStock: true, description: 'Grilled chicken sandwich' },
    { shopId: recHutId, name: 'Masala Chai', price: 15, category: 'TEA', isVeg: true, inStock: true, description: 'Spiced Indian tea' },
    { shopId: recHutId, name: 'Maggi', price: 30, category: 'SNACKS', isVeg: true, inStock: true, description: 'Classic Maggi noodles' },
    { shopId: recHutId, name: 'Lemonade', price: 25, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Fresh squeezed lemonade' },

    // ── REC COFFEE SHOP ──
    { shopId: recCoffeeId, name: 'Espresso', price: 60, category: 'COFFEE', isVeg: true, inStock: true, description: 'Strong single shot espresso' },
    { shopId: recCoffeeId, name: 'Cappuccino', price: 80, category: 'COFFEE', isVeg: true, inStock: true, description: 'Espresso with frothy milk' },
    { shopId: recCoffeeId, name: 'Cafe Latte', price: 90, category: 'COFFEE', isVeg: true, inStock: true, description: 'Espresso with steamed milk' },
    { shopId: recCoffeeId, name: 'Cold Coffee', price: 75, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Chilled blended coffee' },
    { shopId: recCoffeeId, name: 'Iced Americano', price: 70, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Espresso over ice water' },
    { shopId: recCoffeeId, name: 'Green Tea', price: 40, category: 'TEA', isVeg: true, inStock: true, description: 'Antioxidant rich green tea' },
    { shopId: recCoffeeId, name: 'Masala Chai', price: 25, category: 'TEA', isVeg: true, inStock: true, description: 'Classic spiced milk tea' },
    { shopId: recCoffeeId, name: 'Chocolate Frappe', price: 110, category: 'COLD BEVERAGES', isVeg: true, inStock: true, description: 'Blended chocolate coffee' },
    { shopId: recCoffeeId, name: 'Croissant', price: 60, category: 'SNACKS', isVeg: true, inStock: true, description: 'Buttery baked croissant' },
    { shopId: recCoffeeId, name: 'Blueberry Muffin', price: 55, category: 'SNACKS', isVeg: true, inStock: true, description: 'Fresh blueberry muffin' },
    { shopId: recCoffeeId, name: 'Caramel Macchiato', price: 100, category: 'COFFEE', isVeg: true, inStock: true, description: 'Layered vanilla caramel coffee' },
    { shopId: recCoffeeId, name: 'Hazelnut Latte', price: 95, category: 'COFFEE', isVeg: true, inStock: true, description: 'Hazelnut flavoured latte' },

  ];

  await Product.insertMany(allProducts);
  console.log('Products seeded:', allProducts.length);

  await Student.insertMany(students);
  console.log('Students seeded:', students.length);

  mongoose.disconnect();
  console.log('✅ Seeding complete!');
};

seed().catch(console.error);
