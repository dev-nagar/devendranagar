import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
    getfollowFriendsRequest,
    getSuggestedFriend,
} from "@/store/auth/userProfile/action";
import {
    Box,
    Typography,
    Avatar,
    Button,
    CircularProgress,
    TextField,
    Divider,
    InputAdornment,
    Grid,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
const FriendsSuggession = ({ onClose, onStartChat }) => {
    const dispatch = useDispatch();
    const [users, setUsers] = useState([]);
    const [suggestedFriends, setSuggestedFriends] = useState();
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const { t } = useTranslation();
    const router = useRouter();
    const [pagination, setPagination] = useState({
        page: 1,
        rowsPerPage: 50,
    });
    useEffect(() => {
        const fetchFriends = async () => {
            try {
                setLoading(true);
                await dispatch(
                    getfollowFriendsRequest(
                        {
                            ...pagination,
                            query: searchTerm,
                        },
                        (response, error) => {
                            if (response) {
                                setUsers(response?.users || []);
                                // setSuggestedFriends(response?.suggestedFriends || []);
                            } else {
                                console.error("Error fetching friends:", error);
                            }
                            setLoading(false);
                        }
                    )
                );
            } catch (error) {
                console.error("Error fetching friends:", error);
            }
        };

        const debounceTimer = setTimeout(() => {
            fetchFriends();
        }, 300);
        return () => clearTimeout(debounceTimer);
    }, [dispatch, pagination.page, pagination.rowsPerPage, searchTerm]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setPagination((prev) => ({ ...prev, page: 1 }));
    };

    const handleAction = (user) => {
        console.log("Action for", user);
        if (!user) return;

        const status = user?.status?.toLowerCase();

        // Case 1: Open chat if already friends
        if (status === "message") {
            router.push("/UserProfile/MessageBox");
            return;
        }

        // Case 2: Cancel request if already requested (pending)
        if (status === "pending" || status === "requested") {
            const payload = {
                receiverId: user?.id,
                request_id: user?.request_id,
                receiverType: user?.type,
                requestType: "unfollow",
            };

            dispatch(
                getSuggestedFriend(payload, (response, error) => {
                    if (response?.statusCode === 200) {
                        // ✅ Update to "follow" again
                        setUsers((prevUsers) =>
                            prevUsers.map((u) =>
                                u.id === user.id ? { ...u, status: "follow" } : u
                            )
                        );
                        toast.success("Request cancelled. You can follow again.");
                    } else {
                        toast.error(response?.message || "Something went wrong");
                    }
                })
            );
            return;
        }

        // Case 3: Follow / Accept request
        if (status === "follow" || status === "accept") {
            const payload = {
                receiverId: user?.id,
                request_id: user?.request_id,
                receiverType: user?.type,
                requestType: user?.status,
            };

            dispatch(
                getSuggestedFriend(payload, (response, error) => {
                    if (response?.statusCode === 200 || response?.statusCode === 201) {
                        let newStatus = "follow";

                        if (
                            response.status === "pending" ||
                            response.message?.toLowerCase().includes("pending")
                        ) {
                            newStatus = "pending"; // show "Requested"
                        } else if (status === "accept") {
                            newStatus = "message"; // chat available
                        }

                        setUsers((prevUsers) =>
                            prevUsers.map((u) =>
                                u.id === user.id
                                    ? {
                                        ...u,
                                        status: newStatus,
                                        request_id: response.friendshipId || null,
                                    }
                                    : u
                            )
                        );

                        toast.success(response?.message);
                    } else {
                        toast.error(response?.message);
                    }
                })
            );
        }
    };

    // ✅ Button text mapper
    const getButtonText = (status) => {
        switch (status?.toLowerCase()) {
            case "follow":
                return "Follow";
            case "accept":
                return "Accept";
            case "message":
                return "Message";
            case "pending":
            case "requested":
                return "Requested";
            default:
                return status;
        }
    };

    const renderUserItem = (user) => (
        <Box
            key={user?.id}
            sx={{
                display: "flex",
                alignItems: "center",
                p: 2,
                borderBottom: "1px solid #f0f0f0",
            }}
        >
            <Avatar
                src={user?.profileImage || "/dummyImage.png"}
                sx={{ width: 56, height: 56, mr: 2, cursor: "pointer" }}
                onClick={() => handleUserProfile(user)}
            >
                {user?.firstName?.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0, cursor: "pointer" }} onClick={() => handleUserProfile(user)}>
                <Typography variant="subtitle1" noWrap>
                    {user?.firstName} {user?.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                    @{user?.username}
                </Typography>
            </Box>
            <Button
                size="small"
                onClick={() => handleAction(user)}
                sx={{
                    color: user?.status === "message" ? "white" : "black",
                    border: "1px solid black",
                    borderRadius: "8px",
                    textTransform: "none",
                    minWidth: "100px",
                    borderColor: user?.status === "message" ? "#00C29B" : "black",
                    backgroundColor:
                        user?.status === "message" ? "#00C29B" : "transparent",
                    "&:hover": {
                        backgroundColor:
                            user?.status === "message" ? "#00A685" : "rgba(0, 0, 0, 0.04)",
                    },
                }}
            >
                {/* {user?.status} */}
                {getButtonText(user?.status)}
            </Button>
        </Box>
    );

    const handleUserProfile = (user) => {
        // console.log("uuuuuuuuuuuuuuu", user);
        router.push(`/UserProfile/User/ShareProfileLink?userName=${encodeURIComponent(user?.username)}`)
    }

    return (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                marginTop: "-12px",
            }}
        >
            {/* Search Bar */}

            <Box>
                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                        <CircularProgress style={{ color: "#00C29B" }} />
                    </Box>
                ) : (
                    <>
                        {users?.length > 0 ? (
                            <>
                                <Typography
                                    fontWeight={600}
                                    sx={{
                                        p: 2,
                                        fontSize: { md: "16px", sm: "16px", xs: "16px", textAlign: "center" },
                                    }}
                                >
                                    {t("Messages.SuggestedFriend")}
                                </Typography>
                                <Box
                                    sx={{
                                        paddingLeft: 2,
                                        justifyContent: "center",
                                        display: "flex",
                                    }}
                                >
                                    <TextField
                                        fullWidth
                                        variant="outlined"
                                        placeholder={t("Messages.searchByName")}
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                        size="small"
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <SearchIcon sx={{ color: "gray" }} />
                                                </InputAdornment>
                                            ),
                                        }}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: "12px",
                                            },
                                            "& .MuiInputBase-input": {
                                                fontSize: "12px",
                                            },
                                            width: { xs: "100%", sm: "30%" },
                                            height: "35px",
                                        }}
                                    />
                                </Box>
                                {/* {users.map(renderUserItem)} */}
                                <Grid container spacing={2} px={2}>
                                    {users.map((user) => (
                                        <Grid
                                            item
                                            xs={12}
                                            sm={6}
                                            md={4}
                                            lg={4}
                                            xl={3}
                                            key={user?.id}
                                        >
                                            {renderUserItem(user)}
                                        </Grid>
                                    ))}
                                </Grid>
                            </>
                        ) : (
                            <Box sx={{ p: 3, textAlign: "center" }}>
                                <Typography variant="body1" color="text.secondary">
                                    {searchTerm
                                        ? "No matching friends found"
                                        : "No friends to display"}
                                </Typography>
                            </Box>
                        )}
                    </>
                )}
            </Box>
        </Box>
    );
};
export default FriendsSuggession;

