import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    pinHash: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      trim: true,
      default: 'CareerVault User',
    },
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'dark',
    },
    favorites: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true },
)

userSchema.methods.comparePin = async function (pin) {
  return bcrypt.compare(pin, this.pinHash)
}

const User = mongoose.model('User', userSchema)
export default User
