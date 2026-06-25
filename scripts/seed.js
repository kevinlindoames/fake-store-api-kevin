const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dotenvExpand = require('dotenv-expand');

const Product = require('../model/product');
const User = require('../model/user');
const Cart = require('../model/cart');

const products = require('../data/products.json');
const users = require('../data/users.json');
const carts = require('../data/carts.json');

const myEnv = dotenv.config();
dotenvExpand.expand(myEnv);

async function seed() {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL is not defined');
    }

    await mongoose.connect(process.env.DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    await Promise.all([
      Product.deleteMany({}),
      User.deleteMany({}),
      Cart.deleteMany({}),
    ]);

    console.log('Existing collections cleared');

    await Product.insertMany(products);
    await User.insertMany(users);
    await Cart.insertMany(carts);

    console.log('Seed completed successfully');
  } catch (error) {
    console.error('Seed failed', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();