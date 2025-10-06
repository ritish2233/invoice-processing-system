
import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { styled } from '@mui/system';


const StyledAppBar = styled(AppBar)({
  backgroundColor: '#2E3B55', // dark blue
  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
});

const Logo = styled(Typography)({
  flexGrow: 1,
  fontWeight: 'bold',
  fontSize: '1.5rem',
  cursor: 'pointer',
});

const Header = () => {
  return (
    <StyledAppBar position="static">
      <Toolbar>
        <Logo variant="h6">Invoice Manager</Logo>
        <Box>
          <Button color="inherit">Home</Button>
          <Button color="inherit">Invoices</Button>
          <Button color="inherit">About</Button>
          <Button color="inherit">Logout</Button>
        </Box>
      </Toolbar>
    </StyledAppBar>
  );
};

export default Header;