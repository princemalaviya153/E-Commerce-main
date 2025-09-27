import mongoose from 'mongoose';
import users from './data/users.js';
import products from './data/products.js';
import User from './models/userModel.js';
import Product from './models/productModel.js';
import Order from './models/orderModel.js';
import connectDB from './config/db.js';
import colors from 'colors';
import 'dotenv/config';

connectDB();

const importData = async () => {
  try {
    console.log('Starting data import...');
    
    await Order.deleteMany();
    console.log('Orders deleted');
    
    await User.deleteMany();
    console.log('Users deleted');
    
    await Product.deleteMany();
    console.log('Products deleted');

    const createUsers = await User.insertMany(users);
    console.log(`Created ${createUsers.length} users`);

    const adminUser = createUsers[0]._id;
    console.log('Admin user ID:', adminUser);

    const sampleProducts = products.map(product => {
      return { ...product, user: adminUser };
    });

    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`Created ${createdProducts.length} products`);
    
    // Verify products were created
    const productCount = await Product.countDocuments();
    console.log(`Total products in database: ${productCount}`);
    
    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.log(`Error: ${error.message}`.red.inverse);
    console.log('Full error:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await User.deleteMany();
    await Product.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.log(`Error: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
