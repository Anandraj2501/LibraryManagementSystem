import 'dotenv/config'
import mongoose from 'mongoose'
import Book from './models/Book.js'
import Author from "./models/author.js";

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI)

 await Author.deleteMany()
  await Book.deleteMany()

  const [martin, coelho] = await Author.create([
    { name: 'Robert C. Martin', bio: 'Software engineer and author', email: 'martin@example.com' },
    { name: 'Paulo Coelho',     bio: 'Brazilian novelist',           email: 'coelho@example.com' }
  ])

  await Book.create([
    { title: 'Clean Code',          price: 499, author: martin._id },
    { title: 'The Clean Coder',     price: 399, author: martin._id },
    { title: 'The Alchemist',       price: 299, author: coelho._id },
    { title: 'Eleven Minutes',      price: 349, author: coelho._id }
  ])

  console.log('Seeded!')
  await mongoose.disconnect()
}

seed();