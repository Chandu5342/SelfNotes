import ToolkitCategory from '../models/ToolkitCategory.js'

export const createCategory = async (req, res) => {
  const category = await ToolkitCategory.create({ user: req.user.id, ...req.body })
  res.status(201).json({ success: true, data: category })
}

export const getCategories = async (req, res) => {
  const categories = await ToolkitCategory.find({ user: req.user.id })
  res.json({ success: true, data: categories })
}

export const updateCategory = async (req, res) => {
  const category = await ToolkitCategory.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true, runValidators: true },
  )
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' })
  res.json({ success: true, data: category })
}

export const deleteCategory = async (req, res) => {
  const category = await ToolkitCategory.findOneAndDelete({ _id: req.params.id, user: req.user.id })
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' })
  res.json({ success: true, message: 'Category deleted' })
}
