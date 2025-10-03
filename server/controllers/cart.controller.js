export async function addToCartItemController(request, response) {
  try {
    return response.json({ message: 'Item added to cart (stub)', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getCartItemController(request, response) {
  try {
    return response.json({ data: [], success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function updateCartItemQtyController(request, response) {
  try {
    return response.json({ message: 'Cart item qty updated (stub)', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function deleteCartItemQtyController(request, response) {
  try {
    return response.json({ message: 'Cart item deleted (stub)', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

