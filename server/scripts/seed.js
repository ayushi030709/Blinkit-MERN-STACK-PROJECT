import dotenv from 'dotenv'
dotenv.config()
import mongoose from 'mongoose'
import CategoryModel from '../models/category.model.js'
import SubCategoryModel from '../models/subcategory.model.js'
import ProductModel from '../models/product.model.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blinkeyit'

async function run() {
  await mongoose.connect(MONGODB_URI)

  const fruits = await CategoryModel.create({ name: 'Fruits', image: '' })
  const vegetables = await CategoryModel.create({ name: 'Vegetables', image: '' })

  const citrus = await SubCategoryModel.create({ name: 'Citrus', image: '', category: [fruits._id] })

  await ProductModel.create({
    name: 'Orange',
    image: ['https://via.placeholder.com/300x200.png?text=Orange'],
    category: [fruits._id],
    subcategory: [citrus._id],
    unit: '1 kg',
    stock: 100,
    price: 49,
    discount: 0,
    description: 'Fresh oranges',
    more_details: {},
    publish: true
  })

  console.log('Seed completed')
  await mongoose.disconnect()
}

run().catch(async (e) => {
  console.error(e)
  await mongoose.disconnect()
  process.exit(1)
})


