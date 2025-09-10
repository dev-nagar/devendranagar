import React, { useState } from "react";
import {
    Container,
    Grid,
    TextField,
    Button,
    MenuItem,
    Box,
    InputLabel,
    TextareaAutosize,
    Typography,
    Dialog,
    DialogTitle,
    DialogActions,
    Select,
    FormControl,
    IconButton,
    DialogContent,
    CircularProgress,
} from "@mui/material";
import { FiImage } from "react-icons/fi";
import { Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { addUserTicketManagement } from "@/store/orderDetails/action";
import { useTranslation } from "react-i18next";

const AddUserTicketManagement = ({ open, onClose, item }) => {
    const { t } = useTranslation();
    const supportTypes = [
        t("createTicket.refundRequest"),
        t("createTicket.qualityIssue"),
        t("createTicket.paymentIssue"),
        t("createTicket.accountProblem"),
        t("createTicket.otherIssue"),
        t("createTicket.other"),
    ];
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const handleSubmit = (values, { resetForm }) => {
        const formData = new FormData();
        setLoading(true);

        formData.append("subject", values.productname);
        formData.append("description", values.description);
        formData.append("ticket_category", values.productType);

        if (item?.order_id) {
            formData.append("order_id", item.order_id);
            formData.append("specific_order", true);
        } else {
            formData.append("specific_order", false);
        }

        if (values.productImage) {
            formData.append("documents", values.productImage);
        }

        dispatch(
            addUserTicketManagement(formData, (response, error) => {
                console.log("Response:", response);
                console.log("Error:", error);
                if (response?.statusCode === 200) {
                    setLoading(false);
                    toast.success("Ticket added successfully!");
                    resetForm();
                    onClose();
                } else {
                    console.error("Failed to add ticket:", error, response);
                    toast.error(response?.message || "Failed to add ticket");
                    setLoading(false);
                }
            })
        );
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle sx={{ position: "relative" }}>
                {t("createTicket.title")}
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{ position: "absolute", right: 8, top: 8, color: "grey.500" }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Container
                    maxWidth="md"
                    sx={{
                        mt: 0,
                        mb: 4,
                        p: { xs: 0, md: 2, sm: 3 },
                        bgcolor: "white",
                        boxShadow: 0,
                        borderRadius: 2,
                    }}
                    style={{ marginBottom: "0px" }}
                >
                    <Formik
                        initialValues={{
                            productType: "",
                            productname: "",
                            description: "",
                            productImage: null,
                        }}
                        validationSchema={Yup.object({
                            productType: Yup.string().required(t("createTicket.supportTypeRequired")),
                            productname: Yup.string().required(t("common.titleRequired")),
                            description: Yup.string().max(
                                500,
                                t("invoiceDetails.validation.description")
                            ),
                        })}
                        onSubmit={handleSubmit}
                    >
                        {({
                            values,
                            handleChange,
                            handleSubmit,
                            setFieldValue,
                            errors,
                            touched,
                        }) => (
                            <form onSubmit={handleSubmit}>
                                <Grid container spacing={2} mt={4}>
                                    <Grid item xs={12} sm={6}>
                                        <InputLabel shrink>{t("createTicket.supportType")}</InputLabel>
                                        <FormControl fullWidth>
                                            <Select
                                                name="productType"
                                                value={values.productType}
                                                onChange={handleChange}
                                                sx={{
                                                    border: "1px solid #0000003D",
                                                    borderRadius: "10px",
                                                    bgcolor: "#f9f9f9",
                                                }}
                                                error={
                                                    touched.productType && Boolean(errors.productType)
                                                }
                                            >
                                                <MenuItem disabled value="">
                                                    <em>{t("contactSupport.selectSupportType")}</em>
                                                </MenuItem>
                                                {supportTypes.map((type) => (
                                                    <MenuItem key={type} value={type}>
                                                        {type}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                            {touched.productType && errors.productType && (
                                                <Typography color="error" variant="caption">
                                                    {errors.productType}
                                                </Typography>
                                            )}
                                        </FormControl>
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <InputLabel shrink>{t("common.title")}</InputLabel>
                                        <TextField
                                            fullWidth
                                            placeholder={t("common.enterTitle")}
                                            name="productname"
                                            value={values.productname}
                                            onChange={handleChange}
                                            error={touched.productname && Boolean(errors.productname)}
                                            helperText={touched.productname && errors.productname}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <InputLabel shrink>{t("common.description")}</InputLabel>
                                        <TextareaAutosize
                                            minRows={3}
                                            maxRows={6}
                                            style={{
                                                width: "100%",
                                                padding: "10px",
                                                border: "1px solid #0000003D",
                                                borderRadius: "10px",
                                            }}
                                            placeholder={t("common.enterDescription")}
                                            name="description"
                                            value={values.description}
                                            onChange={handleChange}
                                            error={touched.description && Boolean(errors.description)}
                                            helperText={touched.description && errors.description}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <InputLabel shrink>{t("ticketSupport.uploadImage")}</InputLabel>
                                        <Box
                                            border={1}
                                            p={2}
                                            textAlign="center"
                                            sx={{
                                                cursor: "pointer",
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                height: 120,
                                                border: "1px solid #0000003D",
                                                borderRadius: "10px",
                                            }}
                                        >
                                            <input
                                                type="file"
                                                accept="image/*"
                                                style={{ display: "none" }}
                                                id="product-image-upload"
                                                onChange={(event) =>
                                                    setFieldValue("productImage", event.target.files[0])
                                                }
                                            />
                                            <label
                                                htmlFor="product-image-upload"
                                                style={{ flex: "0 0 auto" }}
                                            >
                                                <IconButton component="span">
                                                    <FiImage size={30} />
                                                </IconButton>
                                            </label>

                                            <Box
                                                sx={{
                                                    flex: 1,
                                                    ml: 2,
                                                    height: "100%",
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                {values.productImage ? (
                                                    <Box
                                                        sx={{
                                                            position: "relative",
                                                            width: "150px",
                                                            height: "100%",
                                                        }}
                                                    >
                                                        <img
                                                            src={URL.createObjectURL(values.productImage)}
                                                            alt="Product"
                                                            style={{
                                                                height: "100%",
                                                                width: "100%",
                                                                objectFit: "cover",
                                                                borderRadius: "8px",
                                                            }}
                                                        />
                                                        <IconButton
                                                            onClick={() => setFieldValue("productImage", null)}
                                                            sx={{
                                                                position: "absolute",
                                                                top: 0,
                                                                right: 0,
                                                                color: "red",
                                                                backgroundColor: "white",
                                                                borderRadius: "50%",
                                                                padding: "2px",
                                                                "&:hover": {
                                                                    backgroundColor: "#f8d7da",
                                                                },
                                                            }}
                                                            size="small"
                                                        >
                                                            ✕
                                                        </IconButton>
                                                    </Box>
                                                ) : (
                                                    <Typography variant="body2" color="textSecondary">
                                                        {t("common.uploadImage")}
                                                    </Typography>
                                                )}
                                            </Box>
                                        </Box>
                                    </Grid>

                                    <Grid item xs={12} textAlign="center" mt={2}>
                                        <DialogActions
                                            sx={{
                                                justifyContent: "flex-end",
                                                mt: 2,
                                            }}
                                        >
                                            <Button
                                                onClick={onClose}
                                                variant="outlined"
                                                sx={{
                                                    color: "#fff",
                                                    backgroundColor: "red",
                                                    borderColor: "red",
                                                    "&:hover": {
                                                        backgroundColor: "red",
                                                        borderColor: "red",
                                                    },
                                                    mr: 2,
                                                    textTransform:"none"
                                                }}
                                            >
                                                {t("buttons.cancel")}
                                            </Button>
                                            <Button
                                                type="submit"
                                                variant="contained"
                                                color="success"
                                                sx={{
                                                    backgroundColor: "#00C29B !important",
                                                    textTransform: "none",
                                                    minWidth: "100px",
                                                }}
                                                disabled={loading}
                                            >
                                                {loading ? (
                                                    <CircularProgress size={24} sx={{ color: "#fff" }} />
                                                ) : (
                                                   t("buttons.save")
                                                )}
                                            </Button>
                                        </DialogActions>
                                    </Grid>
                                </Grid>
                            </form>
                        )}
                    </Formik>
                </Container>
            </DialogContent>
        </Dialog>
    );
};

export default AddUserTicketManagement;
