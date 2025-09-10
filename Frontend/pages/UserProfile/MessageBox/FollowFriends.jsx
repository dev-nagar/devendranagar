import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getfollowFriendsRequest } from "@/store/auth/userProfile/action";
import {
    Box,
    Typography,
    Avatar,
    Button,
    CircularProgress,
    TextField,
    Divider,
    InputAdornment
} from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from "react-i18next";
import i18n from 'i18next';
const FollowFriends = ({ onClose, onStartChat }) => {
    const dispatch = useDispatch();
    const [users, setUsers] = useState([]);
    const [suggestedFriends, setSuggestedFriends] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { t } = useTranslation();
    const [pagination, setPagination] = useState({
        page: 1,
        rowsPerPage: 50
    });
    useEffect(() => {
        const fetchFriends = async () => {
            try {
                setLoading(true);
                await dispatch(getfollowFriendsRequest({
                    ...pagination,
                    query: searchTerm
                }, (response, error) => {
                    if (response) {
                        setUsers(response?.users || [])
                        setSuggestedFriends(response?.suggestedFriends || []);
                    } else {
                        console.error("Error fetching friends:", error);
                    }
                    setLoading(false);
                }));
            } catch (error) {
                console.error("Error fetching friends:", error);
            }
        };

        const debounceTimer = setTimeout(() => {
            fetchFriends();
        }, 500);

        return () => clearTimeout(debounceTimer);
    }, [dispatch, pagination.page, pagination.rowsPerPage, searchTerm]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setPagination(prev => ({ ...prev, page: 1 }));
    };
    const renderUserItem = (user) => (
        <Box
            key={user?.id}
            sx={{
                display: 'flex',
                alignItems: 'center',
                p: 2,
                borderBottom: '1px solid #f0f0f0',
                '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }
            }}
        >
            <Avatar
                src={user?.profileImage || "/dummyImage.png"}
                sx={{ width: 56, height: 56, mr: 2 }}
            >
                {user?.firstName?.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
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
                    color: "black",
                    border: "1px solid black",
                    borderRadius: "8px",
                    textTransform: "none",
                    minWidth: "100px",

                }}
            >
                {user?.status}
            </Button>
        </Box>
    );

    const handleAction = (user) => {
        // console.log(`Action for ${user?.id}:`, user?.username);
        if (onStartChat) {
            onStartChat(user);
        }
    };
    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', marginTop: "-12px" }}>
            {/* Search Bar */}
            <Box sx={{ p: 1 }}>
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
                                <SearchIcon sx={{ color: 'gray' }} />
                            </InputAdornment>
                        ),
                    }}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '12px',
                        }
                    }}
                />
            </Box>
            <Box >
                {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                        <CircularProgress style={{ color: "#00C29B" }} />
                    </Box>
                ) : (
                    <>
                        {users?.length > 0 ? (
                            <>
                                <Typography fontWeight={600} sx={{ p: 2, fontSize: { md: "16px", sm: "16px", xs: "16px" } }}>
                                    {t("Messages.SuggestedFriend")}
                                </Typography>
                                {/* {suggestedFriends.map(renderUserItem)} */}
                                {users.map(renderUserItem)}
                            </>
                        ) : (
                            <Box sx={{ p: 3, textAlign: 'center' }}>
                                <Typography variant="body1" color="text.secondary">
                                    {searchTerm ? 'No matching friends found' : 'No friends to display'}
                                </Typography>
                            </Box>
                        )}
                    </>
                )}
            </Box>
        </Box>
    );
};
export default FollowFriends;