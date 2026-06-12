import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import DeleteIcon from '@mui/icons-material/Delete'

interface Todo {
  id: number
  title: string
  completed: boolean
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState('')

  useEffect(() => {
    fetch('/api/todos')
      .then(r => r.json())
      .then(setTodos)
      .catch(console.error)
  }, [])

  async function addTodo(e: React.FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) return
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle }),
    })
    const todo = await res.json()
    setTodos(prev => [...prev, todo])
    setNewTitle('')
  }

  async function toggleTodo(id: number, completed: boolean) {
    await fetch(`/api/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !completed }),
    })
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !completed } : t)))
  }

  async function deleteTodo(id: number) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  return (
    <Card variant="outlined" component="section" data-testid="todo-list" sx={{ p: 2 }}>
      <Typography variant="h6" component="h2" gutterBottom fontWeight={600}>
        Todos
      </Typography>
      <Box
        component="form"
        onSubmit={addTodo}
        data-testid="add-todo-form"
        sx={{ display: 'flex', gap: 1, mb: 2 }}
      >
        <TextField
          size="small"
          fullWidth
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder="New todo…"
          inputProps={{ 'data-testid': 'todo-input' }}
        />
        <Button type="submit" variant="contained" data-testid="add-todo-button">
          Add
        </Button>
      </Box>
      <List disablePadding>
        {todos.map(todo => (
          <ListItem
            key={todo.id}
            data-testid={`todo-item-${todo.id}`}
            disableGutters
            secondaryAction={
              <IconButton
                edge="end"
                aria-label="delete"
                onClick={() => deleteTodo(todo.id)}
                data-testid={`todo-delete-${todo.id}`}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            }
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Checkbox
                edge="start"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, todo.completed)}
                inputProps={{ 'data-testid': `todo-checkbox-${todo.id}` } as React.InputHTMLAttributes<HTMLInputElement>}
              />
            </ListItemIcon>
            <ListItemText
              primary={todo.title}
              primaryTypographyProps={{
                sx: { textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? 'text.disabled' : 'text.primary' },
              }}
            />
          </ListItem>
        ))}
      </List>
    </Card>
  )
}
