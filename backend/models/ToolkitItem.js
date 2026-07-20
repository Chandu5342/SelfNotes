import mongoose from 'mongoose'

const toolkitItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'ToolkitCategory', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    type: {
      type: String,
      enum: ['text', 'link', 'file', 'note', 'template'],
      required: true,
    },
    content: { type: String, trim: true },
    url: { type: String, trim: true },
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true },
)

const ToolkitItem = mongoose.model('ToolkitItem', toolkitItemSchema)
export default ToolkitItem
