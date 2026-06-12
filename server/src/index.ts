import express from 'express'
import authRouter from './routes/auth'
import todosRouter from './routes/todos'

const app = express()
const PORT = 4000

app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/todos', todosRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
