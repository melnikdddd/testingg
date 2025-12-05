import './styles.css';
import { Box, Container, Paper } from '@mui/material';
import { ElementDrawer } from './components/widgets';

export default function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'grey.100',
      }}
    >
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: 3 }}>
          <ElementDrawer />
        </Paper>
      </Container>
    </Box>
  );
}
