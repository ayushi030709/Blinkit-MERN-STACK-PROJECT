import ProductModel from "../models/product.model.js"

export async function createProductController(request, response) {
  try {
    const doc = await ProductModel.create(request.body)
    return response.json({ data: doc, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getProductController(request, response) {
  try {
    const { page = 1, limit = 20 } = request.query
    const docs = await ProductModel.find({ publish: true })
      .skip((Number(page)-1) * Number(limit))
      .limit(Number(limit))
    return response.json({ data: docs, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getProductByCategory(request, response) {
  try {
    const { category } = request.body
    const docs = await ProductModel.find({ category })
    return response.json({ data: docs, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getProductByCategoryAndSubCategory(request, response) {
  try {
    const { category, subcategory } = request.body
    const docs = await ProductModel.find({ category, subcategory })
    return response.json({ data: docs, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getProductDetails(request, response) {
  try {
    const { productId } = request.body
    const doc = await ProductModel.findById(productId)
    return response.json({ data: doc, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function updateProductDetails(request, response) {
  try {
    const { id, ...rest } = request.body
    await ProductModel.findByIdAndUpdate(id, rest)
    return response.json({ message: 'Product updated', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function deleteProductDetails(request, response) {
  try {
    const { id } = request.query
    await ProductModel.findByIdAndDelete(id)
    return response.json({ message: 'Product deleted', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function searchProduct(request, response) {
  try {
    const { q, search, page = 1, limit = 20 } = request.body
    const term = q || search || ''
    const regex = new RegExp(term, 'i')

    const filter = term ? { name: regex, publish: true } : { publish: true }
    const count = await ProductModel.countDocuments(filter)
    const totalPage = Math.max(1, Math.ceil(count / Number(limit)))

    const docs = await ProductModel.find(filter)
      .skip((Number(page)-1) * Number(limit))
      .limit(Number(limit))

    return response.json({ data: docs, page: Number(page), totalPage, success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

