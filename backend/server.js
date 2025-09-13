import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage for todos (in production, use a database)
let todos = [
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Build a full-stack app', completed: false },
  { id: 3, text: 'Deploy to production', completed: false }
]

let nextId = 4

// Routes
app.get('/api/hello', (req, res) => {
  res.json({ 
    message: 'Hello from Node.js backend! 🚀',
    timestamp: new Date().toISOString()
  })
})

// Get all todos
app.get('/api/todos', (req, res) => {
  res.json(todos)
})

// Add a new todo
app.post('/api/todos', (req, res) => {
  const { text } = req.body
  
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Todo text is required' })
  }

  const newTodo = {
    id: nextId++,
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  }

  todos.push(newTodo)
  res.status(201).json(newTodo)
})

// Update a todo
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params
  const { text, completed } = req.body
  const todoIndex = todos.findIndex(todo => todo.id === parseInt(id))

  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' })
  }

  if (text !== undefined) todos[todoIndex].text = text.trim()
  if (completed !== undefined) todos[todoIndex].completed = completed
  todos[todoIndex].updatedAt = new Date().toISOString()

  res.json(todos[todoIndex])
})

// Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params
  const todoIndex = todos.findIndex(todo => todo.id === parseInt(id))

  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' })
  }

  todos.splice(todoIndex, 1)
  res.status(204).send()
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📱 Frontend should be running on http://localhost:3000`)
  console.log(`🔗 API available at http://localhost:${PORT}/api`)
})
