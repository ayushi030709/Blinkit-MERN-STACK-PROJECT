export async function addAddressController(request, response) {
  try {
    return response.json({ message: 'Address added (stub)', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function getAddressController(request, response) {
  try {
    return response.json({ data: [], success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function updateAddressController(request, response) {
  try {
    return response.json({ message: 'Address updated (stub)', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

export async function deleteAddresscontroller(request, response) {
  try {
    return response.json({ message: 'Address disabled (stub)', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

