import React from 'react';
import { 
  Box, 
  Typography, 
  Checkbox, 
  Table, 
  TableBody, 
  TableCell, 
  TableRow, 
  Divider, 
  Button,
  TextField,
  Grid,
  Paper,
  useMediaQuery,
  useTheme,
  Container,
  Stack,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import Layout from '@/components/layout/Layout';
import { useRouter } from 'next/router';

const ReviewSummary = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();

  const handleClick = () => {
    // router.push("/");
  }

  return (
    <Layout>
      <Box sx={{ 
        minHeight: '100vh',
        py: 4,
        mt: "90px",
        backgroundColor: '#f5f5f5'
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {/* Left Column - Review Summary */}
            <Grid item xs={12} md={7}>
              <Paper elevation={0} sx={{ 
                p: 4, 
                borderRadius: 2,
                backgroundColor: '#D9D9D930',
                boxShadow: '0px 2px 8px rgba(0,0,0,0.1)'
              }}>
                <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
                  Review Summary
                </Typography>

                {/* Cruise Details */}
                <Box sx={{ mb: 4 }}>
                  <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Alaska to Auckland
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>04 Jan 2025  1 Room</Typography>
                  
                  <Divider sx={{ my: 3 }} />
                  
                  <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Total Fare
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#00C29B' }}>
                    44,196.43 €
                  </Typography>
                </Box>

                {/* Available Offers */}
            <Box>
            <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
                Available Offer
            </Typography>
            
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
                Room 1
            </Typography>
            
            <Table sx={{ 
                '& .MuiTableCell-root': {
                borderBottom: '1px solid #e0e0e0',
                // padding: '12px 16px',
                width: '33.33%', // Equal width for all three columns
                background:"white"
                }
            }}>
                <TableBody>
                {/* Header Row */}
                {/* <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Upgrade Option</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Price</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
                </TableRow> */}
                
                {/* Upgrade Options */}
                <TableRow>
                    <TableCell>
                    <Typography>Upgrade room 1 to Ocean view Upper</Typography>
                    </TableCell>
                    <TableCell>
                    <Typography sx={{ fontWeight: 'bold' }}>499 €</Typography>
                    </TableCell>
                    <TableCell>
                    <Button 
                        variant="contained" 
                        size="small"
                        fullWidth
                        sx={{ 
                        whiteSpace: 'nowrap',
                        backgroundColor: '#00C29B',
                        color: 'white',
                        '&:hover': { backgroundColor: '#3a8e6a' }
                        }}
                    >
                        Select
                    </Button>
                    </TableCell>
                </TableRow>
                
                <TableRow>
                    <TableCell>
                    <Typography>Upgrade room 1 to Ocean view Premier</Typography>
                    </TableCell>
                    <TableCell>
                    <Typography sx={{ fontWeight: 'bold' }}>550 €</Typography>
                    </TableCell>
                    <TableCell>
                    <Button 
                        variant="contained" 
                        size="small"
                        fullWidth
                        sx={{ 
                        whiteSpace: 'nowrap',
                        backgroundColor: '#00C29B',
                        color: 'white',
                        '&:hover': { backgroundColor: '#3a8e6a' }
                        }}
                    >
                        Select
                    </Button>
                    </TableCell>
                </TableRow>
                
                <TableRow>
                    <TableCell>
                    <Typography>Upgrade room 1 to Ocean view Standard</Typography>
                    </TableCell>
                    <TableCell>
                    <Typography sx={{ fontWeight: 'bold' }}>600 €</Typography>
                    </TableCell>
                    <TableCell>
                    <Button 
                        variant="contained" 
                        size="small"
                        fullWidth
                        sx={{ 
                        whiteSpace: 'nowrap',
                        backgroundColor: '#00C29B',
                        color: 'white',
                        '&:hover': { backgroundColor: '#3a8e6a' }
                        }}
                    >
                        Select
                    </Button>
                    </TableCell>
                </TableRow>
                </TableBody>
            </Table>
            </Box>
              </Paper>
            </Grid>

            {/* Right Column - Payment Summary */}
            <Grid item xs={12} md={5}>
              <Paper elevation={0} sx={{ 
                p: 4, 
                borderRadius: 2,
                backgroundColor: 'white',
                boxShadow: '0px 2px 8px rgba(0,0,0,0.1)'
              }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Pay Now
                </Typography>
                
                <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Payment Summary
                </Typography>
                
                <Table size="small" sx={{ mb: 3 }}>
                  <TableBody>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 'bold', borderBottom: 'none', px: 0 }}>Order ID</TableCell>
                      <TableCell sx={{ borderBottom: 'none', px: 0 }}>C-24124196</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 'bold', borderBottom: 'none', px: 0 }}>Total</TableCell>
                      <TableCell sx={{ borderBottom: 'none', px: 0 }}>44,196.43 €</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                
                <List disablePadding sx={{ mb: 3 }}>
                  <ListItem sx={{ px: 0, py: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', minWidth: 120 }}>DEPARTURE</Typography>
                    <Box>
                      <Typography variant="body2">Alaska</Typography>
                      <Typography variant="body2">04 Jan 2025, 6:00PM</Typography>
                    </Box>
                  </ListItem>
                  
                  <ListItem sx={{ px: 0, py: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', minWidth: 120 }}>ARRIVAL</Typography>
                    <Box>
                      <Typography variant="body2">Alaska</Typography>
                      <Typography variant="body2">06 Jan 2025, 8:00PM</Typography>
                    </Box>
                  </ListItem>
                  
                  <ListItem sx={{ px: 0, py: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', minWidth: 120 }}>Total nights</Typography>
                    <Typography variant="body2">2M/3D</Typography>
                  </ListItem>
                  
                  <ListItem sx={{ px: 0, py: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', minWidth: 120 }}>Total Guest</Typography>
                    <Typography variant="body2">Q2</Typography>
                  </ListItem>
                  
                  <ListItem sx={{ px: 0, py: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', minWidth: 120 }}>Total Cabins</Typography>
                    <Typography variant="body2">O1</Typography>
                  </ListItem>
                  
                  <ListItem sx={{ px: 0, py: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', minWidth: 120 }}>Cruise EMPRESS</Typography>
                    <Typography variant="body2">Apply</Typography>
                  </ListItem>
                </List>
                
                <Divider sx={{ my: 3 }} />
                
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Apply Coupan
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>Coupan Code</Typography>
                  <TextField 
                    size="small"
                    variant="outlined"
                    fullWidth
                    sx={{ mb: 2 }}
                  />
                </Box>
                
                {/* Pay Now Button */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                  <Button 
                    variant="contained" 
                    size="large"
                    fullWidth
                    sx={{ 
                      py: 1.5, 
                      fontSize: '1rem',
                      backgroundColor: '#00C29B',
                      '&:hover': {
                        backgroundColor: '#3a8e6a'
                      }
                    }}
                    onClick={handleClick}
                  >
                    Pay Now
                  </Button>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Layout>
  );
};

export default ReviewSummary;