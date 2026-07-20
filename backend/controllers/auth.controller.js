import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

export const register = async (req, res) => {
  const { email, pin } = req.body
  if (!email || !pin) return res.status(400).json({ success: false, message: 'Email and PIN are required' })
  if (!/^[0-9]{4}$/.test(pin)) return res.status(400).json({ success: false, message: 'PIN must be exactly 4 digits' })

  const existing = await User.findOne({ email })
  if (existing) return res.status(409).json({ success: false, message: 'Email already registered' })

  const pinHash = await bcrypt.hash(pin, 10)
  const user = await User.create({ email, pinHash })
  const token = createToken(user.id)

  res.status(201).json({ success: true, data: { user: { email: user.email, theme: user.theme }, token } })
}

export const login = async (req, res) => {
  const { email, pin } = req.body
  if (!email || !pin) return res.status(400).json({ success: false, message: 'Email and PIN are required' })
  const user = await User.findOne({ email })
  if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' })
  const validPin = await user.comparePin(pin)
  if (!validPin) return res.status(401).json({ success: false, message: 'Invalid credentials' })

  const token = createToken(user.id)
  res.json({ success: true, data: { user: { email: user.email, theme: user.theme }, token } })
}

export const logout = async (req, res) => {
  res.json({ success: true, message: 'Logged out' })
}

export const me = async (req, res) => {
  res.json({ success: true, data: req.user })
}

export const changePin = async (req, res) => {
  const { currentPin, newPin } = req.body
  if (!/^[0-9]{4}$/.test(newPin)) return res.status(400).json({ success: false, message: 'New PIN must be exactly 4 digits' })
  const user = await User.findById(req.user.id)
  if (!user) return res.status(404).json({ success: false, message: 'User not found' })
  const validPin = await user.comparePin(currentPin)
  if (!validPin) return res.status(401).json({ success: false, message: 'Current PIN is invalid' })
  user.pinHash = await bcrypt.hash(newPin, 10)
  await user.save()
  res.json({ success: true, message: 'PIN changed successfully' })
}
