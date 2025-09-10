import Layout from '@/components/layout/Layout';
import { Box, Typography, Card, Avatar, Divider, Grid } from '@mui/material';
import EuroIcon from '@mui/icons-material/Euro';
import Image from 'next/image';

const OrderTracking = () => {

  const orderDetails = [
    {
      image: '/images/Burger.png', // Replace with your actual image path
      title: 'SPICY DOUBLE BURGER',
      price: '7.50',
    },
    {
      image: '/images/Burger.png', // Replace with your actual image path
      title: 'FRIED CHICKEN BURGER',
      price: '7.50',
    },
    {
      image: '/images/Burger.png', // Replace with your actual image path
      title: 'SPICY DOUBLE BURGER',
      price: '7.50',
    },
  ];



  return (
    <Layout>
      <Box sx={{ p: 2, mt: '55px' }}>
        <Grid container spacing={4}>
          {/* Map and Delivery Steps */}
          <Grid item xs={12} md={9.5}>
            {/* <Card sx={{ p: 3, borderRadius: '12px', boxShadow: 3 }}> */}
            {/* Map Section */}
            <Box sx={{ position: 'relative', height: '40.40270551508845vh', borderRadius: '12px' }}>
              <Image
                src="/images/Mapsicle Map.png"  // Replace with your map image path
                alt="Map"
                layout="fill"
                objectFit="cover"
                style={{ borderRadius: '12px' }} // Ensure the image fits properly
              />
            </Box>
            {/* </Card> */}
          </Grid>

          {/* Delivery Partner */}
          <Grid item xs={12} md={2.5}>
            {/* Delivery Time */}
            <Grid item xs={12} md={12}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column', // Stack items vertically
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: '1px solid #00C29B',
                  borderRadius: '12px',
                  p: 3,
                  backgroundColor: '#00C29B', // Set the background color to green
                  color: '#fff', // Set text color to white
                  mb: 3, // Add margin-bottom to create spacing below this box
                  height: 'auto', // Set height to auto to fit content
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 'bold',
                    color: '#fff', // White color for "Your Delivery Time"
                    textAlign: 'center',
                    fontSize: '14px', // Adjust font size as needed
                  }}
                >
                  Your Delivery Time
                </Typography>
                <Typography
                  sx={{
                    color: '#263238', // White color for "Estimated 8:30 - 9:15 PM"
                    fontWeight: 'bold',
                    textAlign: 'center',
                    mt: 1, // Add margin-top to create spacing between the two texts
                    fontSize: '13.77px', // Adjust font size as needed
                  }}
                >
                  Estimated 8:30 - 9:15 PM
                </Typography>
              </Box>
            </Grid>

            {/* Delivery Partner */}
            <Grid item xs={12} md={12}>
              <Box
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  p: 3,
                  boxShadow: 3,
                  backgroundColor: '#fff',
                  height: 'auto', // Set height to auto to fit content
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    src="/images/3d_character_41.png"
                    alt="John Smith"
                    sx={{ width: 54, height: 54, mr: 3 }}
                  />
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column', // Stack items vertically
                      justifyContent: 'center', // Center content vertically
                      alignItems: 'center', // Center content horizontally
                    }}
                  >
                    <Typography sx={{ fontWeight: 'bold', fontSize: '20px' }}>John Smith</Typography>
                    <Typography sx={{ color: '#999', fontSize: '15px' }}>Your Delivery Partner</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      backgroundColor: '#00C29B', // Set background color
                      borderRadius: '50%', // Make it circular
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      mr: 3,
                    }}
                  >
                    <Image src="/images/message1.png" alt="message" width={32} height={32} />
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column', // Stack items vertically
                      // justifyContent: 'center', // Center content vertically
                      // alignItems: 'center', // Center content horizontally
                    }}
                  >
                    <Typography sx={{ fontWeight: 'bold', fontSize: '15px' }}>Email</Typography>
                    <Typography sx={{ color: '#999', fontSize: '12px' }}>John@gmail.com</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      backgroundColor: '#00C29B', // Set background color
                      borderRadius: '50%', // Make it circular
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      mr: 3,
                    }}
                  >
                    <Image src="/images/telephone.png" alt="telephone" width={22} height={22} />
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column', // Stack items vertically
                      // justifyContent: 'center', // Center content vertically
                      // alignItems: 'center', // Center content horizontally
                    }}
                  >
                    <Typography sx={{ fontWeight: 'bold', fontSize: '15px' }}>Telephone</Typography>
                    <Typography sx={{ color: '#999', fontSize: '12px' }}>00 000 122 0000</Typography>
                  </Box>
                </Box>

              </Box>
            </Grid>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={9.5}>
            <Grid
              container
              spacing={3} // Add spacing between the two grid items
            >
              {/* First Grid Item */}
              <Grid item xs={12} md={4}>
                <Box
                  sx={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '12px',
                    p: 3,
                    boxShadow: 3,
                    backgroundColor: '#fff',
                    height: 'auto',
                  }}
                >
                  {/* placeorder */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {/* Place Order Image */}
                    <Image
                      src="/images/placeorder.png"
                      alt="placeorder"
                      width={41}
                      height={39}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly
                    />

                    {/* Place Order Text */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column', // Stack text vertically
                        alignItems: 'flex-start', // Align text to the left
                        ml: 2, // Add margin-left to create spacing between the image and text
                      }}
                    >
                      <Typography sx={{ fontWeight: 'bold', fontSize: '20px', color: '#00C29B' }}>
                        Place order
                      </Typography>
                    </Box>
                  </Box>
                  {/* Line Image */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      // ml: 2, // Add margin-left to create spacing between Place Order and Line images
                    }}
                  >
                    <Image
                      src="/images/Line.png"
                      alt="Line"
                      width={43}
                      height={41}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly

                    />
                  </Box>


                  {/* Preparing your order */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {/* Cooking Image */}
                    <Image
                      src="/images/cooking.png"
                      alt="placeorder"
                      width={41}
                      height={39}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly
                    />

                    {/*  Preparing your order Text */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column', // Stack text vertically
                        alignItems: 'flex-start', // Align text to the left
                        ml: 2, // Add margin-left to create spacing between the image and text
                      }}
                    >
                      <Typography sx={{ fontWeight: 'bold', fontSize: '20px', color: '#00C29B' }}>
                        Preparing your order
                      </Typography>
                    </Box>
                  </Box>
                  {/* Line Image */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      // ml: 2, // Add margin-left to create spacing between Place Order and Line images
                    }}
                  >
                    <Image
                      src="/images/Line.png"
                      alt="Line"
                      width={43}
                      height={41}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly

                    />
                  </Box>

                  {/* On the way */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {/* Driver Image */}
                    <Image
                      src="/images/Driver.png"
                      alt="Driver"
                      width={41}
                      height={39}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly
                    />

                    {/*  Preparing your order Text */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column', // Stack text vertically
                        alignItems: 'flex-start', // Align text to the left
                        ml: 2, // Add margin-left to create spacing between the image and text
                      }}
                    >
                      <Typography sx={{ fontWeight: 'bold', fontSize: '20px', color: '#00C29B' }}>
                        Driver arrived
                      </Typography>
                    </Box>
                  </Box>
                  {/* Line Image */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      // ml: 2, // Add margin-left to create spacing between Place Order and Line images
                    }}
                  >
                    <Image
                      src="/images/Line2.png"
                      alt="Line2"
                      width={43}
                      height={41}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly

                    />
                  </Box>

                  {/* Delivered */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {/* correct Image */}
                    <Image
                      src="/images/correct.png"
                      alt="correct"
                      width={41}
                      height={39}
                      style={{ objectFit: 'contain' }} // Ensure the image fits properly
                    />

                    {/*  Driver arrived Text */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column', // Stack text vertically
                        alignItems: 'flex-start', // Align text to the left
                        ml: 2, // Add margin-left to create spacing between the image and text
                      }}
                    >
                      <Typography sx={{ fontWeight: 'bold', fontSize: '20px', color: '#263238B8' }}>
                        Delivered
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              {/* Second Grid Item */}
              <Grid item xs={12} md={8}>
                <Box
                  sx={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '12px',
                    boxShadow: 3,
                    backgroundColor: '#fff',
                    height: '328px',
                  }}
                >

                  {/* Image orderShipped */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between', // Distribute items across the row
                      alignItems: 'center', // Align items vertically in the center
                      p: 1
                    }}
                  >
                    {/* Driver Image */}
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Image
                        src="/images/motorcycle.png" // Replace with your actual image path
                        alt="Order"
                        width={30}
                        height={20}
                        style={{ objectFit: 'contain' }}
                      />
                      {/* Order No and Order Shipped */}
                      <Box sx={{ ml: 2 }}>
                        <Typography sx={{ fontWeight: 'bold', fontSize: '13px' }}>
                          Order No - 123456
                        </Typography>
                        <Typography sx={{ color: '#00C29B', fontWeight: 'bold', fontSize: '10px' }}>
                          Order Shipped
                        </Typography>
                      </Box>
                    </Box>

                    {/* Price Section */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {/* Euro Icon */}
                      <EuroIcon
                        sx={{
                          fontSize: 20, // Set the size of the icon
                          color: '#00C29B', // Set the color of the icon
                        }}
                      />
                      <Typography sx={{ color: '#00C29B', fontWeight: 'bold', fontSize: '15px', ml: 1 }}>
                        127.90
                      </Typography>
                    </Box>
                  </Box>

                  {/* Border */}
                  <Divider
                    sx={{
                      width: '100%', // Ensure the divider takes the full width
                      borderStyle: 'dashed', // Use dashed style for more visible spacing
                      // borderWidth: '1px', // Apply the border width only to the top
                      borderColor: '#e0e0e0', // Set the color of the dashed line
                    }}
                  />

                  {/* Scrollable Order Details Container */}
                  <Box
                    sx={{
                      maxHeight: '200px', // Set a fixed height for the scrollable container
                      overflowY: 'auto', // Enable vertical scrolling
                      p: 1,
                      '&::-webkit-scrollbar': {
                        display: 'none', // Hide scrollbar for WebKit-based browsers
                      },
                      scrollbarWidth: 'none', // Hide scrollbar for Firefox
                    }}
                  >
                    {/* Order Details */}
                    {orderDetails.map((order, index) => (
                      <Box
                        key={index} // Use index as the key (or a unique identifier if available)
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between', // Distribute items across the row
                          alignItems: 'center', // Align items vertically in the center
                          p: 1,
                          flexDirection: { xs: 'column', sm: 'row' }, // Stack items vertically on small screens
                        }}
                      >
                        {/* Burger Image and Title */}
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            flexDirection: { xs: 'column', sm: 'row' }, // Stack image and text vertically on small screens
                            textAlign: { xs: 'center', sm: 'left' }, // Center text on small screens
                          }}
                        >
                          <Image
                            src={order.image} // Dynamically load the image from the orderDetails array
                            alt={order.title} // Use the title as the alt text
                            width={95}
                            height={89}
                            style={{ objectFit: 'contain' }}
                          />
                          {/* Burger Title */}
                          <Box sx={{ ml: { xs: 0, sm: 6 }, mt: { xs: 2, sm: 0 } }}>
                            <Typography
                              sx={{
                                fontWeight: 'bold',
                                fontSize: { xs: '2vh', sm: '2.2vh' }, // Adjust font size for small screens
                              }}
                            >
                              {order.title} {/* Dynamically render the title */}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Price Section */}
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: { xs: 'center', sm: 'flex-end' }, // Center price on small screens
                            mt: { xs: 2, sm: 0 }, // Add margin-top on small screens
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: 'bold',
                              fontSize: { xs: '2vh', sm: '2.2vh' }, // Adjust font size for small screens
                              mr: { xs: 0, sm: 4 }, // Remove margin-right on small screens
                              display: 'flex',
                              alignItems: 'center',
                            }}
                          >
                            {order.price} {/* Dynamically render the price */}
                            {/* Euro Icon */}
                            <EuroIcon
                              sx={{
                                fontSize: { xs: '2vh', sm: '2.2vh' }, // Adjust icon size for small screens
                                ml: 0.5, // Add spacing between the price and the Euro icon
                              }}
                            />
                          </Typography>
                        </Box>
                      </Box>
                    ))}

                  </Box>

                  {/* Border */}
                  <Divider
                    sx={{
                      width: '100%', // Ensure the divider takes the full width
                      borderStyle: 'dashed', // Use dashed style for more visible spacing
                      // borderWidth: '1px', // Apply the border width only to the top
                      borderColor: '#e0e0e0', // Set the color of the dashed line
                    }}
                  />

                  {/* Subtotal */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between', // Distribute items across the row
                      alignItems: 'center', // Align items vertically in the center
                      p: 1,
                      position: 'relative', // Use relative positioning for better alignment
                    }}
                  >
                    {/* Subtotal Text */}
                    <Box
                      sx={{
                        position: 'absolute', // Position the Subtotal in the center
                        left: '30%', // Move to the center horizontally
                        transform: 'translateX(-50%)', // Adjust for centering
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Typography sx={{ fontWeight: 'bold', fontSize: '2.2vh' }}>
                        Subtotal
                      </Typography>
                    </Box>

                    {/* Price Section */}
                    {/* Price Section */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        ml: 'auto', // Push the price section to the right
                      }}
                    >
                      <Typography sx={{ fontWeight: 'bold', fontSize: '2.2vh', }}>
                        15.00
                        {/* Euro Icon */}
                        <EuroIcon
                          sx={{
                            fontSize: '2.2vh', // Set the size of the icon
                          }}
                        />
                      </Typography>

                    </Box>
                  </Box>

                </Box>
              </Grid>

            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};

export default OrderTracking;
