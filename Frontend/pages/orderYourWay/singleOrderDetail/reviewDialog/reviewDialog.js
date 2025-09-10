import React, { useState } from 'react';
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
    TextareaAutosize,
    Radio,
    FormControlLabel,
    RadioGroup,
    Rating,
    CircularProgress
} from '@mui/material';
import { companyRatingRequest } from "../../../../store/orderDetails/action";
import CloseIcon from '@mui/icons-material/Close';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import i18next from "i18next";
const validationSchema = Yup.object().shape({
    rating: Yup.number()
        .required(i18next.t("invoiceDetails.validation.ratingRequired"))
        .min(1, i18next.t("invoiceDetails.validation.ratingMin"))
        .max(5, i18next.t("invoiceDetails.validation.ratingMax")),
    serviceFast: Yup.string()
        .required(i18next.t("invoiceDetails.validation.serviceFastRequired")),
    asDescribed: Yup.string()
        .required(i18next.t("invoiceDetails.validation.asDescribedRequired")),
    comments: Yup.string()
        .required(i18next.t("invoiceDetails.validation.commentsRequired"))
        .max(500, i18next.t("invoiceDetails.validation.commentsMax")),
});
const ReviewDialog = ({ open, onClose, companyData }) => {
    const {t}=useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const dispatch = useDispatch();
    const formik = useFormik({
        initialValues: {
            rating: 0,
            serviceFast: '',
            asDescribed: '',
            comments: ''
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
           setIsSubmitting(true);
            const payload = {
                // company: companyData?.company_id,
                categoryStore:companyData?.store_Id,
                rating: values?.rating,
                review_text: values?.comments,
                fastService: values?.serviceFast,
                asDescribed: values?.asDescribed
            };
            dispatch(companyRatingRequest(payload, (response, error) => {
                setIsSubmitting(false);
                if (response?.statusCode === 200) {
                    toast.success(response?.message);
                    formik.resetForm();
                    onClose();
                } else {
                    toast.error(response?.message || 'Failed to submit review');
                }
            }));
        }
    });
    return (
        <>
            <Dialog
                open={open}
                onClose={() => {
                    formik.resetForm();
                    onClose();
                }}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: '16px',
                        padding: '16px'
                    }
                }}
            >
                <DialogTitle sx={{ p: 0 }}>
                    <Box sx={{ position: 'relative', textAlign: 'center', py: 1 }}>
                        <Typography fontWeight={600} sx={{ fontSize: '18px' }}>
                            {t("invoiceDetails.establishment")}
                        </Typography>
                        <IconButton edge="start" onClick={() => {
                            formik.resetForm();
                            onClose();
                        }} sx={{
                            position: 'absolute',
                            right: 8,
                            top: '50%',
                            transform: 'translateY(-50%)'
                        }}>
                            <CloseIcon />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{
                    p: 0, mt: 2, maxHeight: '60vh',
                    overflowY: 'auto',
                    '&::-webkit-scrollbar': {
                        width: '8px',
                    },
                }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Typography
                                sx={{
                                    fontSize: "1.4rem",
                                    fontWeight: 800,
                                    textAlign: "center",
                                }}
                            >
                                {companyData?.company_name}
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: "1.2rem",
                                    fontWeight: 600,
                                    textAlign: "center",
                                }}
                            >
                                {t("invoiceDetails.rateEstablishment")}
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sx={{ textAlign: 'center' }}>
                            <Rating
                                name="rating"
                                size="large"
                                value={formik.values.rating}
                                onChange={(event, newValue) => {
                                    formik.setFieldValue('rating', newValue);
                                }}
                                onBlur={formik.handleBlur}
                                precision={1}
                                sx={{
                                    '& .MuiRating-icon': {
                                        fontSize: '2.4rem !important',
                                    },
                                    '& .MuiRating-iconFilled': {
                                        color: '#FFD700',
                                    },
                                    '& .MuiRating-iconHover': {
                                        color: '#FFC107',
                                    },
                                }}
                            />
                            {formik.touched.rating && formik.errors.rating && (
                                <Typography sx={{
                                    color: '#d32f2f',
                                    fontSize: '0.75rem',
                                    mt: 0.5,
                                    textAlign: 'center'
                                }}>
                                    {formik.errors.rating}
                                </Typography>
                            )}
                        </Grid>

                        <Grid item xs={12}>
                            <Typography sx={{ mb: 1 }} fontWeight={600}>{t("invoiceDetails.serviceFast")}</Typography>
                            <RadioGroup
                                row
                                name="serviceFast"
                                value={formik.values.serviceFast}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            >
                                <FormControlLabel
                                    value="True"
                                    control={
                                        <Radio
                                            sx={{
                                                color: formik.touched.serviceFast && formik.errors.serviceFast
                                                    ? '#d32f2f'
                                                    : "#00C29B",
                                                '&.Mui-checked': {
                                                    color: "#00C29B",
                                                }
                                            }}
                                        />
                                    }
                                    label={t("OrderReceived.yes")}
                                />
                                <FormControlLabel
                                    value="False"
                                    control={
                                        <Radio
                                            sx={{
                                                color: formik.touched.serviceFast && formik.errors.serviceFast
                                                    ? '#d32f2f'
                                                    : "#00C29B",
                                                '&.Mui-checked': {
                                                    color: "#00C29B",
                                                }
                                            }}
                                        />
                                    }
                                    label={t("OrderReceived.no")}
                                />
                            </RadioGroup>
                            {formik.touched.serviceFast && formik.errors.serviceFast && (
                                <Typography sx={{
                                    color: '#d32f2f',
                                    fontSize: '0.75rem',
                                    mt: 0.5
                                }}>
                                    {formik.errors.serviceFast}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item xs={12}>
                            <Typography sx={{ mb: 1 }} fontWeight={600}>{t("invoiceDetails.asDescribed")}</Typography>
                            <RadioGroup
                                row
                                name="asDescribed"
                                value={formik.values.asDescribed}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            >
                                <FormControlLabel
                                    value="True"
                                    control={
                                        <Radio
                                            sx={{
                                                color: formik.touched.asDescribed && formik.errors.asDescribed
                                                    ? '#d32f2f'
                                                    : "#00C29B",
                                                '&.Mui-checked': {
                                                    color: "#00C29B",
                                                }
                                            }}
                                        />
                                    }
                                    label={t("OrderReceived.yes")}
                                />
                                <FormControlLabel
                                    value="False"
                                    control={
                                        <Radio
                                            sx={{
                                                color: formik.touched.asDescribed && formik.errors.asDescribed
                                                    ? '#d32f2f'
                                                    : "#00C29B",
                                                '&.Mui-checked': {
                                                    color: "#00C29B",
                                                }
                                            }}
                                        />
                                    }
                                    label={t("OrderReceived.no")}
                                />
                            </RadioGroup>
                            {formik.touched.asDescribed && formik.errors.asDescribed && (
                                <Typography sx={{
                                    color: '#d32f2f',
                                    fontSize: '0.75rem',
                                    mt: 0.5
                                }}>
                                    {formik.errors.asDescribed}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item xs={12}>
                            <Typography sx={{ mb: 1 }} fontWeight={600}>{t("invoiceDetails.comments")}</Typography>
                            <TextareaAutosize
                                name="comments"
                                placeholder={t("invoiceDetails.shareExperience")}
                                value={formik.values.comments}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                minRows={4}
                                style={{
                                    width: '100%',
                                    borderRadius: '8px',
                                    border: formik.touched.comments && formik.errors.comments
                                        ? '1px solid #d32f2f'
                                        : '1px solid rgba(0, 0, 0, 0.23)',
                                    padding: '12px 14px',
                                    fontSize: '1rem',
                                    resize: 'vertical',
                                    outline: 'none',
                                    fontFamily: 'inherit'
                                }}
                            />
                            {formik.touched.comments && formik.errors.comments && (
                                <Typography sx={{
                                    color: '#d32f2f',
                                    fontSize: '0.75rem',
                                    mt: 0.5
                                }}>
                                    {formik.errors.comments}
                                </Typography>
                            )}
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{
                    p: 0,
                    mt: 3,
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <Button
                        onClick={() => formik.handleSubmit()}
                        variant="contained"
                        disabled={!formik.isValid || isSubmitting}
                        startIcon={isSubmitting ? <CircularProgress size={20} sx={{ color: '#00C29B' }} /> : null}
                        sx={{
                            borderRadius: '12px',
                            textTransform: 'none',
                            py: 1,
                            fontSize: '16px',
                            fontWeight: 500,
                            backgroundColor: '#00C29B',
                            width: '300px',
                            '&:hover': {
                                backgroundColor: '#3a8f68'
                            },
                            '&:disabled': {
                                backgroundColor: '#f5f5f5',
                                color: '#bdbdbd'
                            }
                        }}
                    >
                        {isSubmitting ? t("invoiceDetails.submitting") : t("invoiceDetails.submitReview")}
                    </Button>
                </DialogActions>
            </Dialog>

        </>
    );
};

export default ReviewDialog;

