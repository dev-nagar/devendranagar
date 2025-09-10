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
import { productRatingRequest } from "../../../../store/orderDetails/action";
import CloseIcon from '@mui/icons-material/Close';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import i18next from "i18next";
const validationSchema = Yup.object().shape({
    rating: Yup.number()
        .min(1, i18next.t("invoiceDetails.validation.ratingMin"))
        .required(i18next.t("invoiceDetails.validation.ratingRequired")),
    meetsExpectations: Yup.string()
        .required(i18next.t("invoiceDetails.validation.meetsExpectationsRequired")),
    productQuality: Yup.string()
        .required(i18next.t("invoiceDetails.validation.productQualityRequired")),
    comments: Yup.string()
        .required(i18next.t("invoiceDetails.validation.commentsRequired"))
        .max(500, i18next.t("invoiceDetails.validation.commentsMax")),
});
const ProductDialog = ({ open, onClose, product_id }) => {
    const {t}=useTranslation();
    const dispatch = useDispatch();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formik = useFormik({
        initialValues: {
            rating: 0,
            meetsExpectations: '',
            productQuality: '',
            comments: ''
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            setIsSubmitting(true);
            const payload = {
                product: product_id,
                rating: values?.rating,
                comment: values?.comments,
                expectationmeet: values?.meetsExpectations,
                quality: values?.productQuality
            };
            dispatch(productRatingRequest(payload, (response, error) => {
                setIsSubmitting(false);
                if (response?.statusCode === 200) {
                    formik.resetForm();
                    onClose();
                    toast.success(response?.message);
                } else {
                    toast.error(response?.message);
                }
            }));
        }
    });
    return (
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
                        {t("ProductFeedback.title")}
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
                                fontSize: "1.2rem",
                                fontWeight: 600,
                                textAlign: "center",
                                mb: 2
                            }}
                        >
                            {t("ProductFeedback.rateQuestion")}
                        </Typography>
                        <Box sx={{ textAlign: 'center' }}>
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
                        </Box>
                    </Grid>
                    <Grid item xs={12}>
                        <Typography sx={{ mb: 1 }} fontWeight={600}>{t("ProductFeedback.expectationsQuestion")}</Typography>
                        <RadioGroup
                            row
                            name="meetsExpectations"
                            value={formik.values.meetsExpectations}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            <FormControlLabel
                                value="True"
                                control={
                                    <Radio
                                        sx={{
                                            color: formik.touched.meetsExpectations && formik.errors.meetsExpectations
                                                ? '#d32f2f'
                                                : "#00C29B",
                                            '&:hover': {
                                                color: "#00C29B",
                                            },
                                            '&.Mui-checked': {
                                                color: "#00C29B",
                                            }
                                        }}
                                    />
                                }
                                label={t("ProductFeedback.yes")}
                            />
                            <FormControlLabel
                                value="False"
                                control={
                                    <Radio
                                        sx={{
                                            color: formik.touched.meetsExpectations && formik.errors.meetsExpectations
                                                ? '#d32f2f'
                                                : "#00C29B",
                                            '&:hover': {
                                                color: "#00C29B",
                                            },
                                            '&.Mui-checked': {
                                                color: "#00C29B",
                                            }
                                        }}
                                    />
                                }
                                label={t("ProductFeedback.no")}
                            />
                        </RadioGroup>
                        {formik.touched.meetsExpectations && formik.errors.meetsExpectations && (
                            <Typography sx={{
                                color: '#d32f2f',
                                fontSize: '0.75rem',
                                mt: 0.5
                            }}>
                                {formik.errors.meetsExpectations}
                            </Typography>
                        )}
                    </Grid>
                    <Grid item xs={12}>
                        <Typography sx={{ mb: 1 }} fontWeight={600}>{t("ProductFeedback.productQuality")}</Typography>
                        <RadioGroup
                            row
                            name="productQuality"
                            value={formik.values.productQuality}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            <FormControlLabel
                                value="good"
                                control={
                                    <Radio
                                        sx={{
                                            color: formik.touched.productQuality && formik.errors.productQuality
                                                ? '#d32f2f'
                                                : "#00C29B",
                                            '&:hover': {
                                                color: "#00C29B",
                                            },
                                            '&.Mui-checked': {
                                                color: "#00C29B",
                                            }
                                        }}
                                    />
                                }
                                label={t("ProductFeedback.good")}
                            />
                            <FormControlLabel
                                value="average"
                                control={
                                    <Radio
                                        sx={{
                                            color: formik.touched.productQuality && formik.errors.productQuality
                                                ? '#d32f2f'
                                                : "#00C29B",
                                            '&:hover': {
                                                color: "#00C29B",
                                            },
                                            '&.Mui-checked': {
                                                color: "#00C29B",
                                            }
                                        }}
                                    />
                                }
                                label={t("ProductFeedback.average")}
                            />
                            <FormControlLabel
                                value="poor"
                                control={
                                    <Radio
                                        sx={{
                                            color: formik.touched.productQuality && formik.errors.productQuality
                                                ? '#d32f2f'
                                                : "#00C29B",
                                            '&:hover': {
                                                color: "#00C29B",
                                            },
                                            '&.Mui-checked': {
                                                color: "#00C29B",
                                            }
                                        }}
                                    />
                                }
                                label={t("ProductFeedback.poor")}
                            />
                        </RadioGroup>
                        {formik.touched.productQuality && formik.errors.productQuality && (
                            <Typography sx={{
                                color: '#d32f2f',
                                fontSize: '0.75rem',
                                mt: 0.5
                            }}>
                                {formik.errors.productQuality}
                            </Typography>
                        )}
                    </Grid>

                    <Grid item xs={12}>
                        <Typography sx={{ mb: 1 }} fontWeight={600}>{t("ProductFeedback.comments")}</Typography>
                        <TextareaAutosize
                            name="comments"
                            placeholder={t("ProductFeedback.describeExperience")}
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
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            {formik.touched.comments && formik.errors.comments && (
                                <Typography sx={{
                                    color: '#d32f2f',
                                    fontSize: '0.75rem',
                                    mt: 0.5
                                }}>
                                    {formik.errors.comments}
                                </Typography>
                            )}

                        </Box>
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
                            backgroundColor: '#00C29B'
                        },
                        '&:disabled': {
                            backgroundColor: '#f5f5f5',
                            color: '#bdbdbd'
                        }
                    }}
                >
                    {isSubmitting ? t("invoiceDetails.submitting") : t("ProductFeedback.submitReview")}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ProductDialog;