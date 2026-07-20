import { uploadBuffer } from '../services/cloudinary.service.js'

export const uploadResume = async (req, res) => {
  if (!req.file || !req.file.buffer) return res.status(400).json({ success: false, message: 'No file provided' })

  const result = await uploadBuffer(req.file.buffer, 'careervault/resumes')
  res.status(201).json({ success: true, data: { url: result.secure_url, publicId: result.public_id } })
}
