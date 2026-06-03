import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Navbar from '../pages/Upload/components/NavBar';

export function RootLayout() {
  return (
    <>
      <Navbar containerMaxWidth="xl" />
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Outlet />
      </Container>
    </>
  );
}

export default RootLayout;
