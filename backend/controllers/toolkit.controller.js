import ToolkitItem from '../models/ToolkitItem.js'
import ToolkitCategory from '../models/ToolkitCategory.js'

export const createToolkitItem = async (req, res) => {
  const { categoryId, category, title, description, type, content, url } = req.body
  const item = await ToolkitItem.create({
    user: req.user.id,
    category: categoryId || category,
    title,
    description,
    type,
    content,
    url,
  })
  res.status(201).json({ success: true, data: item })
}

export const getToolkitItems = async (req, res) => {
  const query = { user: req.user.id }
  const { search, category } = req.query
  if (search) query.$or = [{ title: new RegExp(search, 'i') }, { description: new RegExp(search, 'i') }, { content: new RegExp(search, 'i') }]
  if (category) query.category = category
  const items = await ToolkitItem.find(query).populate('category')
  res.json({ success: true, data: items })
}

export const getToolkitItemById = async (req, res) => {
  const item = await ToolkitItem.findOne({ _id: req.params.id, user: req.user.id }).populate('category')
  if (!item) return res.status(404).json({ success: false, message: 'Toolkit item not found' })
  res.json({ success: true, data: item })
}

export const updateToolkitItem = async (req, res) => {
  const { categoryId, category } = req.body
  const updateData = {
    ...req.body,
    category: categoryId || category || req.body.category,
  }
  const item = await ToolkitItem.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    updateData,
    { new: true, runValidators: true },
  ).populate('category')
  if (!item) return res.status(404).json({ success: false, message: 'Toolkit item not found' })
  res.json({ success: true, data: item })
}

export const deleteToolkitItem = async (req, res) => {
  const item = await ToolkitItem.findOneAndDelete({ _id: req.params.id, user: req.user.id })
  if (!item) return res.status(404).json({ success: false, message: 'Toolkit item not found' })
  res.json({ success: true, message: 'Toolkit item deleted' })
}

export const toggleFavoriteToolkitItem = async (req, res) => {
  const item = await ToolkitItem.findOne({ _id: req.params.id, user: req.user.id })
  if (!item) return res.status(404).json({ success: false, message: 'Toolkit item not found' })
  item.favorite = !item.favorite
  await item.save()
  res.json({ success: true, data: item })
}
