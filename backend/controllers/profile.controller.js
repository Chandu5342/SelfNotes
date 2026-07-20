import User from '../models/User.js'

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-pinHash')
  res.json({ success: true, data: user })
}

export const updateProfile = async (req, res) => {
  const { name, theme } = req.body
  const user = await User.findById(req.user.id)
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  if (name !== undefined) user.name = name
  if (theme && ['light', 'dark'].includes(theme)) user.theme = theme
  await user.save()
  res.json({ success: true, data: user })
}

export const deleteAccount = async (req, res) => {
  const user = await User.findByIdAndDelete(req.user.id)
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  res.json({ success: true, message: 'Account deleted' })
}
