import CategoryModel from "../models/category.model.js"

export async function AddCategoryController(request, response) {
  try {
    const { name, image } = request.body
    const doc = await CategoryModel.create({ name, image })
    return response.json({ data: doc, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getCategoryController(request, response) {
  try {
    const docs = await CategoryModel.find({}).sort({ name: 1 })
    return response.json({ data: docs, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function updateCategoryController(request, response) {
  try {
    const { id, name, image } = request.body
    await CategoryModel.findByIdAndUpdate(id, { name, image })
    return response.json({ message: 'Category updated', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function deleteCategoryController(request, response) {
  try {
    const { id } = request.query
    await CategoryModel.findByIdAndDelete(id)
    return response.json({ message: 'Category deleted', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

