import React, { useState, useEffect } from "react";
import QRCode from "qrcode";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Box,
    Typography,
    Grid,
    Button
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import i18n from 'i18next';
import { Copy, Forward } from "lucide-react";
import ReelShareDialog from "@/pages/Tabbing/Videos/reelShareDialog";

const ShareProfileDialog = ({ open, onClose, profileImage, userData, shortUrl }) => {
    console.log("ttttttttttt", userData);
    // return;
    const [qrCodeUrl, setQrCodeUrl] = useState("");
    const [showProfileImage, setShowProfileImage] = useState(false);
    const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const userId = authUser?.user?.id;
    const [openShare, setOpenShare] = useState(false);
    const [selectedReels, setSelectedReels] = useState([]);
    const [selectedData, setSelectedData] = useState();
    const { t } = useTranslation();
    useEffect(() => {
        if (open && userId) {
            const generateQR = async () => {
                try {
                    const url = await QRCode.toDataURL(userId.toString(), {
                        width: 200,
                        margin: 2,
                        errorCorrectionLevel: 'H'
                    });
                    setQrCodeUrl(url);
                } catch (err) {
                    console.error("Failed to generate QR code", err);
                    toast.error("Failed to generate QR code");
                }
            };
            generateQR();
        }
    }, [open, userId]);

    const toggleImage = () => {
        setShowProfileImage(!showProfileImage);
    };
    const handleCopyLink = async (text) => {
        if (!text) {
            toast.error("No URL available to copy");
            return;
        }
        try {
            await navigator.clipboard.writeText(text);
            toast.success("Share URL copied successfully!");
            onClose(false)
        } catch (err) {
            console.error("Failed to copy:", err);
            toast.error("Failed to copy URL");
            onClose(false)
        }
    };
    const handleShareClick = () => {
        setSelectedData(userData);
        setOpenShare(true);
    }

    return (
        <>
            <Dialog open={open} className="comman-css-popoup" onClose={onClose} maxWidth="xs" >
                <DialogTitle sx={{
                    display: "flex",
                    justifyContent: "end",
                    alignItems: "center",
                    padding: "16px 16px 8px 24px",
                    fontSize: { sm: "18px", xs: "16px" },
                    borderRadius: "100px"
                    // borderBottom:"none"
                }}>
                    {/* {t("profile.yourProfile")} */}
                    <IconButton onClick={onClose} aria-label="close">
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent >
                    <Box sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }}>
                        <Typography variant="body1" gutterBottom>
                            {showProfileImage ? t("addEmployee.profileImage") : t("profile.scanQR")}
                        </Typography>
                        <Box onClick={toggleImage} sx={{ cursor: "pointer", paddingTop: "10px" }}>
                            {showProfileImage ? (
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    style={{
                                        width: "150px",
                                        height: "150px",
                                        border: "1px solid #eee",
                                        borderRadius: "50%",
                                        objectFit: "contain"
                                    }}
                                />
                            ) : qrCodeUrl ? (
                                <img
                                    src={qrCodeUrl}
                                    alt="User ID QR Code"
                                    style={{
                                        width: "150px",
                                        height: "150px",
                                        // border: "1px solid #eee",
                                        borderRadius: "8px",
                                        boxShadow: "0 1px 3px 4px rgb(187 179 179 / 29%)", borderRadius: "14px",
                                        transform: "rotate(-5deg)",
                                    }}
                                />
                            ) : (
                                <Box sx={{
                                    width: 200,
                                    height: 200,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    border: "1px dashed #ccc",
                                    borderRadius: "8px",
                                }}>
                                    <Typography color="text.secondary"> {t("profile.generateQR")} </Typography>
                                </Box>
                            )}
                        </Box>
                        <Box mt={1}>
                            <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                @ {userData?.username}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "center", gap: "10px", paddingTop: "20px" }}>
                        {/* <Grid item xs={12} sm={4} md={4} lg={4}> */}
                        <Button
                            fullWidth
                            // onClick={() => setActiveTab()}
                            sx={{
                                textTransform: "none",
                                fontSize: "13px !important",
                                borderRadius: "10px",
                                backgroundColor: "#00C29B !important",
                                border: "1px solid #00C29B !important",
                                color: "#fff",
                                fontWeight: 500,
                                height: "50px",
                                display: 'flex',
                                flexDirection: "column",
                                lineHeight: "16px",
                                width: "120px"
                            }}
                            onClick={() => handleShareClick()}
                        >
                            Share profile<Forward width={15} height={15} style={{ marginLeft: "" }} />
                        </Button>
                        {/* </Grid> */}
                        {/* <Grid item xs={12} sm={4} md={4} lg={4}> */}
                        <Button
                            fullWidth
                            sx={{
                                textTransform: "none",
                                fontSize: "13px !important",
                                borderRadius: "10px",
                                backgroundColor: "#00C29B !important",
                                border: "1px solid #00C29B !important",
                                color: "#fff",
                                fontWeight: 500,
                                height: "50px",
                                display: 'flex',
                                flexDirection: "column",
                                lineHeight: "16px",
                                width: "120px"
                            }}
                            onClick={() => handleCopyLink(userData?.share_url)}
                        >
                            Copy link  <Copy width={15} height={15} style={{ marginTop: "4px" }} />
                        </Button>
                        {/* </Grid> */}
                    </Box>
                </DialogContent>
            </Dialog>
            <ReelShareDialog
                open={openShare}
                onClose={() => setOpenShare(false)}
                selectedReels={selectedReels}
                reelData={selectedData}
                setSelectedReels={setSelectedReels}
                type="users"
            />
        </>
    );
};

export default ShareProfileDialog;