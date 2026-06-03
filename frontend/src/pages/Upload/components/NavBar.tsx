import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Link as RouterLink } from "react-router-dom";

interface NavBarProps {
  containerMaxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
}

const NavBar = ({ containerMaxWidth = 'xl' }: NavBarProps) => {
  return (
    <AppBar position="static">
      <Container maxWidth={containerMaxWidth} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Toolbar disableGutters>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Simple Expense Tracker
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="inherit" component={RouterLink} to="/">
              Dashboard
            </Button>
            <Button color="inherit" component={RouterLink} to="/upload">
              Upload
            </Button>
            <Button color="inherit" component={RouterLink} to="/visualize">
              Visualize
            </Button>
            <Button color="inherit" component={RouterLink} to="/categories">
              Categories
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default NavBar;
