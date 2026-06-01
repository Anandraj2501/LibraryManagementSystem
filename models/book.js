import mongoose, { Mongoose } from 'mongoose'

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: 2
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    inStock: {
      type: Boolean,
      default: true
    },
    genre: {
      type: String,
      enum: ['fiction', 'tech', 'self-help', 'other'],
      default: 'other'
    },
    reviews: [
      {
        userName: { type: String, required: true },
        rating: { type: Number, min: 1, max: 5, required: true },
        comment: { type: String }
      }
    ]
  },
  { timestamps: true }  // adds createdAt and updatedAt automatically
)

export default mongoose.model('Book', bookSchema)