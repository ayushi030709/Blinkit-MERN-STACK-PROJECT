export default async function uploadImageController(request, response) {
  try {
    return response.json({ url: 'https://example.com/image.jpg', success: true, error: false })
  } catch (error) {
    return response.status(500).json({ message: error.message || error, success: false, error: true })
  }
}

