import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    IconButton,
    Grid,
    TextField,
    FormControlLabel,
    TextareaAutosize,
    Radio,
    CircularProgress
} from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import Videocam from '@mui/icons-material/Videocam';
import { reasonRefundRequest, submitReturnRequest, mediaUrlRequest } from "../../../../store/orderDetails/action";
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
const OrderReceived = ({ open, onClose, data }) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [returnDialogOpen, setReturnDialogOpen] = useState(false);
    const [reasons, setReasons] = useState([]);
    const [selectedReason, setSelectedReason] = useState('');
    const [description, setDescription] = useState('');
    const [selectedItems, setSelectedItems] = useState([]);
    const [documentUrls, setDocumentUrls] = useState([]);
    const [mediaUrl, setMediaUrl] = useState(null);
    const [uploading, setUploading] = useState({
        photos: false,
        video: false
    });
    const [productQuantities, setProductQuantities] = useState({});
    useEffect(() => {
        if (data?.items) {
            setProductQuantities(prev => {
                const newQuantities = { ...prev };
                data.items.forEach(item => {
                    if (item?.product_id && !(item?.product_id in prev)) {
                        newQuantities[item?.product_id] = item?.quantity || 1;
                    }
                });
                return newQuantities;
            });
        }
    }, [data?.items]);
    const fileInputRef = React.useRef(null);
    const videoInputRef = React.useRef(null);
    useEffect(() => {
        dispatch(reasonRefundRequest((response) => {
            if (response?.statusCode === 200) {
                setReasons(response?.categories);
            }
        }));
    }, [dispatch]);
    const handleIncreaseProductQuantity = (productId) => {
        const product = data.items.find((p) => p.product_id === productId);
        if (!product) return;

        const maxQty = product.quantity;
        setProductQuantities((prev) => ({
            ...prev,
            [productId]: Math.min((prev[productId] || 1) + 1, maxQty),
        }));
    };
    const handleReturnDialogClose = () => {
        setReturnDialogOpen(false);
        setSelectedItems([]);
        setSelectedReason('');
        setDescription('');
        setDocumentUrls([]);
        setMediaUrl(null);
    }

    const handleDecreaseProductQuantity = (productId) => {
        setProductQuantities((prev) => {
            const newQty = Math.max((prev[productId] || 1) - 1, 1);
            return {
                ...prev,
                [productId]: newQty,
            };
        });
    };

    const handleOrderConfirmation = (received) => {
        if (received) {
            setReturnDialogOpen(true);
        } else {
            onClose();
        }
    };
    const handleReturnSubmit = () => {
        if (uploading.photos || uploading.video) {
            toast.warning('Please wait for uploads to complete');
            return;
        }
        if (selectedItems.length === 0 || !selectedReason) {
            toast.error('Please select items and a reason for return');
            return;
        }

        const formData = new FormData();
        formData.append('return_reasons', selectedReason);
        formData.append('product_description', description);
        selectedItems.forEach((item) => {
            const product = data?.items.find(i => i.product_id === item);
            formData.append('product_id', item);
            formData.append('quantity', product?.quantity);
        });
        documentUrls.forEach(url => {
            formData.append('product_document', url);
        });

        if (mediaUrl) {
            formData.append('product_video', mediaUrl);
        }

        for (let [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }
        dispatch(submitReturnRequest(formData, (response, error) => {
            if (response?.statusCode === 200) {
                setReturnDialogOpen(false);
                onClose();
                toast.success(response?.message);
                setSelectedItems([]);
                setSelectedReason('');
                setDescription('');
                setDocumentUrls([]);
                setMediaUrl(null);
            } else {
                toast.error(error?.message || 'Failed to submit return request');
            }
        }));
    };
    const toggleItemSelection = (item) => {
        setSelectedItems(prev =>
            prev.includes(item)
                ? prev.filter(i => i !== item)
                : [...prev, item]
        );
    };

    const toggleSelectAll = () => {
        if (selectedItems.length === data?.items?.length) {
            setSelectedItems([]);
        } else {
            setSelectedItems(data?.items?.map(item => item?.product_id) || []);
        }
    };

    const handleMediaUpload = (type) => {
        if (type === 'photo') {
            fileInputRef.current.click();
        } else if (type === 'video') {
            videoInputRef.current.click();
        }
    };
    const uploadFile = async (file, isVideo = false) => {
        const key = isVideo ? 'video' : 'photos';
        setUploading(prev => ({ ...prev, [key]: true }));

        try {
            const formData = new FormData();
            formData.append(isVideo ? 'product_video' : 'product_document', file);

            const response = await new Promise((resolve, reject) => {
                dispatch(mediaUrlRequest(formData, (response, error) => {
                    if (response?.statusCode === 200) {
                        resolve(response);
                    } else {
                        reject(error || 'Upload failed');
                    }
                }));
            });

            if (response?.data?.product_document_urls?.length > 0) {
                toast.success(response?.message || "Document URL generated successfully");
                return response.data.product_document_urls;
            }
            else if (response?.data?.product_video_url) {
                toast.success(response?.message || "Video URL generated successfully");
                return response.data.product_video_url;
            }
            else {
                throw new Error('No media URL received');
            }
        } catch (error) {
            toast.error(`Failed to upload ${isVideo ? 'video' : 'photo'}: ${error.message}`);
            throw error;
        } finally {
            setUploading(prev => ({ ...prev, [key]: false }));
        }
    };
    const handleFileChange = async (e, type) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        try {
            if (type === 'photo') {
                const uploadedUrls = await uploadFile(files[0], false);
                setDocumentUrls(prev => [...prev, ...uploadedUrls]);
            } else if (type === 'video') {
                const url = await uploadFile(files[0], true);
                setMediaUrl(url);
            }
        } catch (error) {
            console.error('Upload error:', error);
        }
    };
    const removeDocument = (index) => {
        setDocumentUrls(prev => prev.filter((_, i) => i !== index));
    };

    const removeMedia = () => {
        setMediaUrl(null);
    };
    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => handleFileChange(e, 'photo')}
                accept="image/*"
                multiple
                style={{ display: 'none' }}
            />
            <input
                type="file"
                ref={videoInputRef}
                onChange={(e) => handleFileChange(e, 'video')}
                accept="video/*"
                style={{ display: 'none' }}
            />
            <Dialog
                open={open}
                onClose={onClose}
                maxWidth="xs"
                fullWidth
                PaperProps={{ sx: { borderRadius: '16px', padding: '16px' } }}
            >
                <DialogTitle sx={{ p: 0 }}>
                    <Box sx={{ position: 'relative', textAlign: 'center', py: 1 }}>
                        <Typography fontWeight={600} sx={{ fontSize: '18px' }}>
                            {t("OrderReceived.title")}
                        </Typography>
                        <IconButton
                            edge="start"
                            onClick={onClose}
                            sx={{
                                position: 'absolute',
                                right: 8,
                                top: '50%',
                                transform: 'translateY(-50%)'
                            }}
                        >
                            <CloseIcon />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ p: 0, mt: 2 }}>
                    <Grid container spacing={2} justifyContent="center">
                        <Grid item xs={12}>
                            <Typography sx={{ fontSize: "1.2rem", fontWeight: 600, textAlign: "center", mb: 3 }}>
                                {t("OrderReceived.question")}
                            </Typography>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ p: 0, mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
                    <Button
                        onClick={() => handleOrderConfirmation(false)}
                        variant="outlined"
                        sx={{
                            borderRadius: '12px',
                            textTransform: 'none',
                            py: 1,
                            fontSize: '16px',
                            fontWeight: 500,
                            color: '#00C29B',
                            borderColor: '#00C29B',
                            width: '140px',
                            '&:hover': { borderColor: '#00C29B' },
                        }}
                    >
                        {t("OrderReceived.no")}
                    </Button>
                    <Button
                        onClick={() => handleOrderConfirmation(true)}
                        variant="contained"
                        sx={{
                            borderRadius: '12px',
                            textTransform: 'none',
                            py: 1,
                            fontSize: '16px',
                            fontWeight: 500,
                            backgroundColor: '#00C29B',
                            width: '140px',
                            '&:hover': { backgroundColor: '#00C29B' },
                        }}
                    >
                        {t("OrderReceived.yes")}
                    </Button>
                </DialogActions>
            </Dialog>
            <Dialog
                open={returnDialogOpen}
                onClose={handleReturnDialogClose}
                maxWidth="sm"
                fullWidth
                PaperProps={{ sx: { borderRadius: '16px', padding: '16px' } }}
            >
                <DialogTitle sx={{ p: 0 }}>
                    <Box sx={{ position: 'relative', textAlign: 'center', py: 1 }}>
                        <Typography fontWeight={600} sx={{ fontSize: '18px' }}>
                            {t("invoiceDetails.requestToReturn")}
                        </Typography>
                        <IconButton
                            edge="start"
                            onClick={() => setReturnDialogOpen(false)}
                            sx={{
                                position: 'absolute',
                                right: 8,
                                top: '50%',
                                transform: 'translateY(-50%)'
                            }}
                        >
                            <CloseIcon />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ p: 0, mt: 2, maxHeight: '60vh', overflowY: 'auto' }}>
                    <Box sx={{ p: 2 }}>
                        <Typography fontWeight={600} sx={{ mb: 2 }}>{t("invoiceDetails.selectItem")}</Typography>
                        <Box>
                            {data?.items?.map((product) => (
                                <Box key={product?.product_id} sx={{ mb: 4 }}>
                                    {/* Product Display */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            borderBottom: "1px solid #ccc",
                                            p: 1,
                                            gap: 2,
                                        }}
                                    >
                                        <Radio
                                            checked={selectedItems.includes(product?.product_id)}
                                            onChange={() => toggleItemSelection(product?.product_id)}
                                            sx={{
                                                color: "#00C29B",
                                                "&.Mui-checked": { color: "#00C29B" },
                                            }}
                                        />
                                        <Box
                                            component="img"
                                            src={product?.image || "/dummyImage.png"}
                                            alt={product?.name}
                                            sx={{
                                                width: 100,
                                                height: 100,
                                                borderRadius: 1,
                                                objectFit: "cover",
                                            }}
                                        />
                                        <Box sx={{ flexGrow: 1 }}>
                                            <Typography sx={{ fontWeight: 600 }}>{product?.name}</Typography>
                                            <Typography sx={{ fontWeight: 600 }}>
                                                {product?.unit_price}€
                                            </Typography>
                                        </Box>
                                        <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                                            ×{product?.quantity}
                                        </Typography>
                                    </Box>
                                    {/* Return Quantity */}
                                    <Box mt={2} sx={{ borderBottom: "1px solid #ccc", p: 1 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                            }}
                                        >
                                            <Typography fontWeight={600}>{t("invoiceDetails.returnQuantity")}</Typography>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                <IconButton
                                                    onClick={() => handleDecreaseProductQuantity(product?.product_id)}
                                                    sx={{
                                                        color: "black",
                                                        border: "1px solid #ccc",
                                                        borderRadius: "15px",
                                                        height: "32px",
                                                        width: "32px",
                                                    }}
                                                    size="small"
                                                    disabled={productQuantities[product.product_id] <= 1}
                                                >
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <Typography mx={1} fontWeight={600}>
                                                    {product?.product_id ? (productQuantities[product?.product_id] ?? 1) : 'N/A'}
                                                </Typography>
                                                <IconButton
                                                    onClick={() => handleIncreaseProductQuantity(product?.product_id)}
                                                    sx={{
                                                        color: "black",
                                                        border: "1px solid #ccc",
                                                        borderRadius: "15px",
                                                        height: "32px",
                                                        width: "32px",
                                                    }}
                                                    size="small"
                                                    disabled={
                                                        productQuantities[product.product_id] >= product.quantity
                                                    }
                                                >
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    </Box>

                                    {/* Reason for Refund */}
                                    <Box mt={2} sx={{ mb: 2 }}>
                                        <Typography fontWeight={600}>{t("invoiceDetails.reasonRefund")}</Typography>
                                        <TextField
                                            fullWidth
                                            select
                                            value={selectedReason} // Should be managed per product ID
                                            onChange={(e) => setSelectedReason(e.target.value)} // Adjust for per-item state
                                            variant="outlined"
                                            SelectProps={{ native: true }}
                                            sx={{ mt: 1 }}
                                        >
                                            <option value="">{t("invoiceDetails.selectAreason")}</option>
                                            {reasons.map((reason) => (
                                                <option key={reason?.type} value={reason?.type}>
                                                    {reason?.title}
                                                </option>
                                            ))}
                                        </TextField>
                                    </Box>
                                    {/* Upload Section */}
                                    <Box>
                                        <Typography fontWeight={600} sx={{ mt: 3, mb: 2 }}>
                                            {t("invoiceDetails.uploadPhotoVideo")}
                                        </Typography>
                                        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                                            <Button
                                                variant="outlined"
                                                startIcon={
                                                    uploading.photos ? (
                                                        <CircularProgress size={20} sx={{ color: "#00C29B" }} />
                                                    ) : (
                                                        <PhotoCamera sx={{ color: "#00C29B" }} />
                                                    )
                                                }
                                                sx={{ flex: 1, color: "#00C29B" }}
                                                onClick={() => handleMediaUpload("photo")} // Adjust per item
                                                disabled={uploading.photos}
                                            >
                                                {t("invoiceDetails.photo")} ({documentUrls.length})
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                startIcon={
                                                    uploading.video ? (
                                                        <CircularProgress size={20} sx={{ color: "#00C29B" }} />
                                                    ) : (
                                                        <Videocam sx={{ color: "#00C29B" }} />
                                                    )
                                                }
                                                sx={{ flex: 1, color: "#00C29B" }}
                                                onClick={() => handleMediaUpload("video")}
                                                disabled={uploading.video}
                                            >
                                                {t("invoiceDetails.video")} {mediaUrl ? "(1)" : ""}
                                            </Button>
                                        </Box>
                                        {/* Uploaded Photos */}
                                        {documentUrls?.length > 0 && (
                                            <Box sx={{ mb: 2 }}>
                                                <Typography variant="subtitle2">{t("feedbackMarketplace.uploadImage")}:</Typography>
                                                {documentUrls?.map((url, index) => (
                                                    <Box
                                                        key={index}
                                                        sx={{ display: "flex", alignItems: "center", mt: 1 }}
                                                    >
                                                        <Box
                                                            component="img"
                                                            src={url}
                                                            alt={`Uploaded photo ${index + 1}`}
                                                            sx={{ width: 50, height: 50, mr: 2, borderRadius: 1 }}
                                                        />
                                                        <Typography variant="caption" sx={{ flexGrow: 1 }}>
                                                            {t("invoiceDetails.photo")} {index + 1}
                                                        </Typography>
                                                        <IconButton size="small" onClick={() => removeDocument(index)}>
                                                            <CloseIcon fontSize="small" />
                                                        </IconButton>
                                                    </Box>
                                                ))}
                                            </Box>
                                        )}
                                        {mediaUrl && (
                                            <Box sx={{ mb: 2 }}>
                                                <Typography variant="subtitle2">{t("invoiceDetails.uploadVideo")}:</Typography>
                                                <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                                                    <Videocam sx={{ fontSize: 50, mr: 2, color: "#00C29B" }} />
                                                    <Typography variant="caption" sx={{ flexGrow: 1 }}>
                                                        {t("invoiceDetails.video")}
                                                    </Typography>
                                                    <IconButton size="small" onClick={removeMedia}>
                                                        <CloseIcon fontSize="small" />
                                                    </IconButton>
                                                </Box>
                                            </Box>
                                        )}
                                    </Box>

                                    {/* Description Field */}
                                    <Box>
                                        <Typography fontWeight={600} sx={{ mb: 1 }}>
                                            {t("invoiceDetails.describeProblem")}
                                        </Typography>
                                        <TextareaAutosize
                                            minRows={4}
                                            placeholder={t("invoiceDetails.describeProblem")}
                                            value={description} // Should be per-product
                                            onChange={(e) => setDescription(e.target.value)} // Adjust for per-item
                                            maxLength={500}
                                            style={{
                                                width: "100%",
                                                borderRadius: "8px",
                                                padding: "12px 14px",
                                                fontSize: "1rem",
                                                resize: "vertical",
                                                outline: "none",
                                                fontFamily: "inherit",
                                                border: "1px solid #ccc",
                                            }}
                                        />
                                        <Typography
                                            variant="caption"
                                            sx={{ display: "block", textAlign: "right" }}
                                        >
                                            {description.length}/500
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 2, mt: 1, display: 'flex', justifyContent: 'space-between' }}>
                    <FormControlLabel
                        control={
                            <Radio
                                checked={selectedItems.length === data?.items?.length && data.items.length > 0}
                                onChange={toggleSelectAll}
                                sx={{
                                    color: "#00C29B",
                                    '&.Mui-checked': { color: "#00C29B" },
                                }}
                            />
                        }
                        label={
                            <Typography sx={{ fontWeight: 600, fontSize: '16px' }}>
                                {t("invoiceDetails.selectAll")}
                            </Typography>
                        }
                    />
                    <Button
                        onClick={handleReturnSubmit}
                        variant="contained"
                        disabled={selectedItems.length === 0 || !selectedReason || uploading.photos || uploading.video}
                        sx={{
                            borderRadius: '20px',
                            textTransform: 'none',
                            fontSize: '16px',
                            fontWeight: 600,
                            backgroundColor: '#00DFA2',
                            px: 3,
                            py: 1,
                            '&:hover': { backgroundColor: '#00DFA2' },
                            '&:disabled': { opacity: 0.7 }
                        }}
                    >
                        {uploading.photos || uploading.video ? t("invoiceDetails.uploading") : t("buttons.submit")}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default OrderReceived;