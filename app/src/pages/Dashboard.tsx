import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import TodoList from '../components/TodoList'

interface Props {
  onLogout: () => void
}

export default function Dashboard({ onLogout }: Props) {
  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Box
        component="header"
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}
      >
        <Typography variant="h4" component="h1" data-testid="dashboard-heading" fontWeight={600}>
          Dashboard
        </Typography>
        <Button variant="outlined" data-testid="logout-button" onClick={onLogout}>
          Log out
        </Button>
      </Box>
      <TodoList />
    </Container>
  )
}
