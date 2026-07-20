import Application from '../models/Application.js'
import ToolkitItem from '../models/ToolkitItem.js'
import ToolkitCategory from '../models/ToolkitCategory.js'

export const searchAll = async (req, res) => {
  const term = req.query.q || ''
  const regex = new RegExp(term, 'i')
  const userId = req.user.id

  const applications = await Application.find({
    user: userId,
    $or: [{ companyName: regex }, { role: regex }, { notes: regex }, { response: regex }],
  }).limit(15)

  const toolkitItems = await ToolkitItem.find({
    user: userId,
    $or: [{ title: regex }, { description: regex }, { content: regex }, { url: regex }],
  })
    .limit(15)
    .populate('category')

  const categories = await ToolkitCategory.find({ user: userId, title: regex }).limit(15)

  res.json({ success: true, data: { applications, toolkitItems, categories } })
}
