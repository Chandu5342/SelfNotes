import mongoose from 'mongoose'

const toolkitCategorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
  },
  { timestamps: true },
)

const ToolkitCategory = mongoose.model('ToolkitCategory', toolkitCategorySchema)
export default ToolkitCategory
