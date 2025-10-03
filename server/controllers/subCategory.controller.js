import SubCategoryModel from "../models/subcategory.model.js"

export async function AddSubCategoryController(request, response) {
  try {
    const { name, image, category } = request.body
    const doc = await SubCategoryModel.create({ name, image, category })
    return response.json({ data: doc, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getSubCategoryController(request, response) {
  try {
    const docs = await SubCategoryModel.find({}).populate('category').sort({ name: 1 })
    return response.json({ data: docs, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function updateSubCategoryController(request, response) {
  try {
    const { id, name, image, category } = request.body
    await SubCategoryModel.findByIdAndUpdate(id, { name, image, category })
    return response.json({ message: 'Subcategory updated', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function deleteSubCategoryController(request, response) {
  try {
    const { id } = request.query
    await SubCategoryModel.findByIdAndDelete(id)
    return response.json({ message: 'Subcategory deleted', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

