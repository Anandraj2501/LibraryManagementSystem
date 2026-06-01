// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  console.error(err.message)

  // CastError — invalid ObjectId e.g. /books/abc
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' })
  }

  // ValidationError — schema validation failed
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message)
    return res.status(400).json({ errors: messages })
  }

  // duplicate key error (we'll use this in auth later)
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Duplicate field value' })
  }

  // fallback
  res.status(500).json({ error: 'Internal server error' })
}

export default errorHandler;