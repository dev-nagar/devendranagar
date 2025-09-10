import { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Button,
    Divider,
    IconButton,
    CardMedia,
    Dialog,
    DialogContent,
    CircularProgress
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFoodDrinkRequest } from '@/store/hotelDetails/action';
import { addCart } from '@/store/addCart/action';
import { toast } from 'react-toastify';
import { useRouter } from "next/navigation";

const FoodDrinkDialog = ({ open, onClose, product }) => {

    const dispatch = useDispatch();
    const { hotelDetails, loading, error } = useSelector((state) => state.hotelDetails);
    const displayData = hotelDetails || {};
    const [quantity, setQuantity] = useState(hotelDetails?.current_quantity);
    const router = useRouter();
    useEffect(() => {
        if (hotelDetails?.current_quantity) {
            setQuantity(hotelDetails.current_quantity);
        }
    }, [hotelDetails]);
    // console.log("hotelDetails", hotelDetails);
    // console.log("product", product);

    const orderTypes = [
        { id: 1, name: "Onsite" },
        { id: 2, name: "Click and Collect" },
        { id: 3, name: "Delivery" },
    ];
    useEffect(() => {
        if (product?.id) {
            const matchedType = orderTypes.find(type => type.name === product?.orderType);
            const key = matchedType?.id;

            const payload = {
                productID: product?.id,
                key,
            };
            if (key) {
                dispatch(fetchFoodDrinkRequest(payload));
            } else {
                console.warn("Unknown orderType:", product?.orderType);
            }
        }
    }, [product?.id, product?.orderType, dispatch]);

    const getOrderType = (hotelDetails) => {
        if (hotelDetails?.onsite === true) return 'Onsite';
        if (hotelDetails?.clickandCollect === true) return 'Click and Collect';
        if (hotelDetails?.onDelivery === true) return "Delivery";
        return 'Onsite';
    };
    const incrementQuantity = () => {
        const newQuantity = quantity + 1;
        setQuantity(newQuantity);
        const payload = {
            product_id: hotelDetails?.item_id,
            company_id: hotelDetails?.company?.companyID,
            quantity: newQuantity,
            action: 'increment',
            order_type: getOrderType(hotelDetails),
        };
        dispatch(
            addCart(payload, (response, error) => {
                if (response?.status === true || response?.statusCode === 200) {
                    toast.success(response.message || 'Item added to cart');
                } else {
                    toast.error(response?.message || 'Something went wrong');
                }
            })
        );
    };
    const decrementQuantity = () => {
        if (quantity > 1) {
            const newQuantity = quantity - 1;
            setQuantity(newQuantity);
            const payload = {
                product_id: hotelDetails?.item_id,
                company_id: hotelDetails?.company?.companyID,
                quantity: newQuantity,
                action: 'decrement',
                order_type: getOrderType(hotelDetails),
            };
            dispatch(
                addCart(payload, (response, error) => {
                    if (response?.status === true || response?.statusCode === 200) {
                        toast.success(response.message || 'Item updated in cart');
                    } else {
                        toast.error(response?.message || 'Something went wrong');
                    }
                })
            );
        }
    };
    const handleAddToCart = () => {
        router.push("/orderShoppingCart");
    };
    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogContent sx={{ p: 0 }}>
                {loading ? (
                    <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <CircularProgress size={40} sx={{ color: "#00C29B" }} />
                    </Box>
                ) : error ? (
                    <Typography sx={{ p: 3, color: 'red' }}>Error: {error}</Typography>
                ) : (
                    <>
                        <CardMedia
                            component="img"
                            height="240"
                            image={
                                displayData.image_url ||
                                displayData.image ||
                                'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=500&q=80'
                            }
                            alt={displayData.item_name || 'Item Image'}
                            sx={{ objectFit: 'cover' }}
                        />
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h5" fontWeight="bold">
                                {displayData.item_name}
                            </Typography>
                            <Typography variant="h6" fontWeight="medium" color="text.secondary">
                                {displayData.distance_km || "0 Km"}
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                {displayData.description || 'The perfect taste you are never going to forget.'}
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Box
                                display="flex"
                                alignItems="center"
                                mb={5}
                                sx={{
                                    backgroundColor: '#00C29B',
                                    color: 'white',
                                    width: 'max-content',
                                    borderRadius: '13px',
                                    padding: '2px 4px',
                                    '& .MuiIconButton-root': {
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: '#00C29B',
                                        },
                                    },
                                    '& .MuiSvgIcon-root': {
                                        fontSize: '1rem',
                                    },
                                }}
                            >
                                <IconButton onClick={decrementQuantity} size="small">
                                    <RemoveIcon />
                                </IconButton>
                                <Typography
                                    variant="body1"
                                    sx={{ mx: 1, minWidth: '24px', textAlign: 'center', fontWeight: 'bold' }}
                                >
                                    {quantity}
                                </Typography>
                                <IconButton onClick={incrementQuantity} size="small">
                                    <AddIcon />
                                </IconButton>
                            </Box>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    size="large"
                                    onClick={handleAddToCart}
                                    sx={{

                                        fontWeight: 'bold',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        backgroundColor: '#00C29B',
                                        borderRadius: '10px',
                                    }}
                                >
                                    Add to cart
                                </Button>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    size="large"
                                    onClick={onClose}
                                    sx={{

                                        fontWeight: 'bold',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        borderColor: '#ff0000',
                                        color: '#ff0000',
                                        borderRadius: '10px',
                                        '&:hover': {
                                            borderColor: '#ff0000',
                                            backgroundColor: '#ff0000',
                                            color: "#fff"
                                        },
                                    }}
                                >
                                    Close
                                </Button>
                            </Box>
                        </Box>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default FoodDrinkDialog;