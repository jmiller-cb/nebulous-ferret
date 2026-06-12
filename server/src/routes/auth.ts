import { Router } from 'express'

const router = Router()

const USERS = [
  { username: 'admin', password: 'password123' },
  { username: 'user', password: 'letmein' },
]

router.post('/login', (req, res) => {
  const { username, password } = req.body

  const match = USERS.find(u => u.username === username && u.password === password)

  if (match) {
    res.json({ message: 'Login successful', username })
  } else {
    res.status(401).json({ message: 'Invalid username or password' })
  }
})

export default router
