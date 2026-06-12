import { Router } from 'express'

const router = Router()

interface Todo {
  id: number
  title: string
  completed: boolean
}

let todos: Todo[] = [
  { id: 1, title: 'Read the docs', completed: false },
  { id: 2, title: 'Write a test', completed: false },
]
let nextId = 3

router.get('/', (_req, res) => {
  res.json(todos)
})

router.post('/', (req, res) => {
  const { title } = req.body
  const todo: Todo = { id: nextId++, title, completed: false }
  todos.push(todo)
  res.status(201).json(todo)
})

router.patch('/:id', (req, res) => {
  const id = Number(req.params.id)
  const todo = todos.find(t => t.id === id)
  if (!todo) return res.status(404).json({ message: 'Not found' })
  Object.assign(todo, req.body)
  res.json(todo)
})

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  todos = todos.filter(t => t.id !== id)
  res.status(204).send()
})

export default router
