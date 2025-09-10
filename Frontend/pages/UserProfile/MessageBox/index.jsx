import Layout from "@/components/layout/Layout";
import Head from "next/head";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaPlus, FaUserAlt } from "react-icons/fa";
import { MdSend } from "react-icons/md";
import { FiCheck } from "react-icons/fi";
import { v4 as uuidv4 } from "uuid";
import useWebSocket, { ReadyState } from "react-use-websocket";
import {
  getWebSocketUrlUsers,
  webSocketUrlUsersToUsersChat,
  webSocketUrlUsersToProffesional,
  getAccessToken,
} from "@/Services/api_Helper";
import KeyboardArrowLeftOutlinedIcon from '@mui/icons-material/KeyboardArrowLeftOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { LiaEdit } from "react-icons/lia";
import { useDispatch } from "react-redux";
import {
  Box,
  CircularProgress,
  Avatar,
  Typography,
  Modal,
  Button,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  useMediaQuery,
  useTheme,
  styled,
  Chip,
} from "@mui/material";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import { Container } from "react-bootstrap";
import UserFooter from "@/pages/footer/Footer";
import { MoreVert } from "@mui/icons-material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Fab from "@mui/material/Fab";
import { ToastContainer, toast } from "react-toastify";
import FollowFriends from "../MessageBox/FollowFriends"
import "react-toastify/dist/ReactToastify.css";
import {
  addProUserUploadImage,
  addProUserReport,
  addProUserBlock,
  addProUserClearall,
} from "@/store/profileAndCompany/action";
import { useTranslation } from "react-i18next";
import i18n from 'i18next';
import { HandHelping, Store } from "lucide-react";
import { useRouter } from "next/router";

const MsgContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  height: "calc(100vh - 64px)",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    height: "100vh",
    position: "relative",
  },
}));

const ChatListContainer = styled(Box)(({ theme, open }) => ({
  width: open ? "350px" : "100%",
  overflowY: "auto",
  borderRight: "1px solid #e0e0e0",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    borderRight: "none",
    borderBottom: "1px solid #e0e0e0",
    maxHeight: "100vh",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    flexShrink: 0,
  },
}));

const MessagePageContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
  [theme.breakpoints.down("md")]: {
    height: "100vh",
    flex: "1 1 auto",
  },
}));

const ChatBox = styled(Box)(({ theme, active }) => ({
  display: "flex",
  padding: theme.spacing(2),
  cursor: "pointer",
  backgroundColor: active ? "rgba(217, 217, 217, 0.19)" : "transparent",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.04)",
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  },
}));

const MessageWrapper = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  overflowY: "auto",
  padding: theme.spacing(2),
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  WebkitOverflowScrolling: "touch",
  overscrollBehavior: "contain",
  minHeight: 0,
}));

const MessageBubble = styled(Box)(({ theme, isCurrentUser }) => ({
  backgroundColor: isCurrentUser ? "#00C29B" : "#f0f0f0",
  color: isCurrentUser ? "white" : "black",
  padding: theme.spacing(1, 2),
  borderRadius: "18px",
  maxWidth: "70%",
  alignSelf: isCurrentUser ? "flex-end" : "flex-start",
  wordBreak: "break-word",
  [theme.breakpoints.down("sm")]: {
    maxWidth: "85%",
    padding: theme.spacing(1),
  },
}));

const ProductMessageBubble = styled(Box)(({ theme, isCurrentUser }) => ({
  backgroundColor: isCurrentUser ? "#f0f0f0" : "#f0f0f0",
  color: isCurrentUser ? "white" : "black",
  // padding: theme.spacing(1),
  borderRadius: "10px",
  // maxWidth: "300px",
  // alignSelf: isCurrentUser ? "flex-end" : "flex-start",
  wordBreak: "break-word",
  cursor: "pointer",
  // "&:hover": {
  //   opacity: 0.9,
  // },
}));

const StoreMessageBubble = styled(Box)(({ theme, isCurrentUser }) => ({
  backgroundColor: isCurrentUser ? "#00C29B" : "#f0f0f0",
  color: isCurrentUser ? "white" : "black",
  padding: theme.spacing(1),
  borderRadius: "12px",
  maxWidth: "400px",
  alignSelf: isCurrentUser ? "flex-end" : "flex-start",
  wordBreak: "break-word",
  cursor: "pointer",
  "&:hover": {
    opacity: 0.9,
  },
}));

const CategoryStoreMessageBubble = styled(Box)(({ theme, isCurrentUser }) => ({
  backgroundColor: isCurrentUser ? "#f0f0f0" : "#f0f0f0",
  color: isCurrentUser ? "white" : "black",
  // padding: theme.spacing(1),
  borderRadius: "10px",
  // maxWidth: "400px",
  // alignSelf: isCurrentUser ? "flex-end" : "flex-start",
  wordBreak: "break-word",
  cursor: "pointer",
  "&:hover": {
    // opacity: 0.9,
  },
}));

const UserMessageBubble = styled(Box)(({ theme, isCurrentUser }) => ({
  backgroundColor: isCurrentUser ? "#f0f0f0" : "#f0f0f0",
  color: isCurrentUser ? "white" : "black",
  padding: theme.spacing(1),
  borderRadius: "12px",
  maxWidth: "300px",
  alignSelf: isCurrentUser ? "flex-end" : "flex-start",
  wordBreak: "break-word",
  cursor: "pointer",
  "&:hover": {
    opacity: 0.9,
  },
}));

const MessageBox = ({ sidebarState }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const openClass = sidebarState === "sidebar-visible";
  const [chatList, setChatList] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isWebSocketConnected, setIsWebSocketConnected] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isMobileViewChatOpen, setIsMobileViewChatOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showFollowFriends, setShowFollowFriends] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const pendingMessages = useRef([]);
  const { t } = useTranslation();
  const router = useRouter();

  const handleEditClick = () => {
    setShowFollowFriends(!showFollowFriends);
  };
  const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
  const userId = authUser?.user?.id;
  const token = getAccessToken();
  const MAX_FILES = 5;

  // WebSocket for chat list
  const wsUrl = getWebSocketUrlUsers(userId);
  const {
    sendJsonMessage: sendListMessage,
    lastJsonMessage: lastListMessage,
    readyState: listReadyState,
  } = useWebSocket(wsUrl, {
    onOpen: () => {
      console.log("Chat list WebSocket connection opened");
      setIsWebSocketConnected(true);
      setIsLoading(false);
      while (pendingMessages.current.length > 0) {
        sendListMessage(pendingMessages.current.shift());
      }
    },
    onClose: () => {
      console.log("Chat list WebSocket connection closed");
      setIsWebSocketConnected(false);
    },
    onError: (error) => {
      console.error("Chat list WebSocket error:", error);
      setIsWebSocketConnected(false);
    },
    shouldReconnect: (closeEvent) => true,
    reconnectAttempts: Infinity,
    reconnectInterval: (attemptNumber) =>
      Math.min(Math.pow(2, attemptNumber) * 1000, 10000),
  });

  const handleBackToChatList = () => {
    setIsMobileViewChatOpen(false);
  };

  // WebSocket for chat
  const [chatWsUrl, setChatWsUrl] = useState(null);
  const {
    sendJsonMessage: sendChatMessage,
    lastJsonMessage: lastChatMessage,
    readyState: chatReadyState,
  } = useWebSocket(chatWsUrl, {
    onOpen: () => console.log("Chat WebSocket connection opened"),
    onClose: () => console.log("Chat WebSocket connection closed"),
    onError: (error) => console.error("Chat WebSocket error:", error),
    shouldReconnect: (closeEvent) => true,
  });

  useEffect(() => {
    const setRealVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };

    setRealVh();
    window.addEventListener("resize", setRealVh);

    return () => window.removeEventListener("resize", setRealVh);
  }, []);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (
      listReadyState === ReadyState.CLOSED ||
      listReadyState === ReadyState.CLOSING
    ) {
      setIsWebSocketConnected(false);
    } else if (listReadyState === ReadyState.OPEN) {
      setIsWebSocketConnected(true);
    }
  }, [listReadyState]);

  useEffect(() => {
    if (lastListMessage !== null) {
      if (lastListMessage.type === "chat_group_list") {
        if (lastListMessage.chats.length > 0) {
          setChatList(lastListMessage?.chats);
          if (!selectedCard) {
            setSelectedCard(lastListMessage.chats[0]);
            setActiveIndex(0);
          }
          localStorage.setItem(
            "chatList",
            JSON.stringify(lastListMessage.chats)
          );
        } else {
          if (listReadyState !== ReadyState.OPEN) {
            localStorage.removeItem("chatList");
            localStorage.removeItem("selectedCard");
            localStorage.removeItem("activeIndex");
          }
        }
      }
    }
  }, [lastListMessage]);
  const isValidMessage = (msg) => {
    return (
      (msg.message && msg.message.trim() !== "") ||
      msg.image ||
      msg.video ||
      msg.reels ||
      msg.productID ||
      msg.categoryStoreID ||
      msg.storeimageID ||
      msg.userID
    );
  };

  useEffect(() => {
    if (lastChatMessage !== null) {
      if (lastChatMessage?.chat_history) {
        const formattedMessages = lastChatMessage?.chat_history?.results
          .filter((msg) => isValidMessage(msg))
          .reverse()
          .map((msg, index) => ({
            id: msg.id || index + 1,
            text: msg.message || "",
            imageUrl: msg.image || null,
            videoUrl: msg.video || null,
            reels: msg.reels || null,
            thumbnailUrl: msg.thumbnailUrl || null,
            messageType: msg.message_type,
            senderId: String(msg.sender_id),
            time: msg.created_at || new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            timestamp: isNaN(new Date(msg?.created_at).getTime())
              ? Date.now()
              : new Date(msg?.created_at).getTime(),
            clientMessageId: msg?.chat_id || null,
            status: "sent",
            productID: msg.productID || null,
            productName: msg.productName || null,
            productImage: msg.productImage || null,
            productType: msg.productType || null,
            productDescription: msg.productDescription || null,
            productCompanyID: msg.productCompanyID || null,
            storeId: msg.storeId || null,
            productSubcategorySlug: msg.productSubcategorySlug || null,
            productCategoryId: msg.productCategoryId || null,
            productCategoryName: msg.productCategoryName || null,
            storeimageID: msg.storeimageID || null,
            storeImageTitle: msg.storeImageTitle || null,
            storeimage: msg.storeimage || null,
            reelID: msg.reelID || null,
            reelStoreName: msg.reelStoreName || null,
            reelstoreId: msg.reelstoreId || null,
            reelTitle: msg.reelTitle || null,
            categoryStoreID: msg.categoryStoreID || null,
            categoryStoreName: msg.categoryStoreName || null,
            categoryStoreImage: msg.categoryStoreImage || null,
            storeCategory: msg.storeCategory || null,
            storecategoryCompanyID: msg.storecategoryCompanyID || null,
            storeCategorySlug: msg.storeCategorySlug || null,
            storeAddress: msg.storeAddress || null,
            categoryStoreUserName: msg.categoryStoreUserName || null,
            userID: msg.userID || null,
            userName: msg.userName || null,
            userProfileImage: msg.userProfileImage || null,
          }))
          .sort((a, b) => a.timestamp - b.timestamp);
        setMessages(formattedMessages);
      } else if (isValidMessage(lastChatMessage)) {
        setMessages((prev) => {
          const exists = prev.some(
            (msg) => msg?.clientMessageId === lastChatMessage?.chat_id
          );

          if (exists) {
            return prev.map((msg) =>
              msg?.clientMessageId === lastChatMessage?.clientMessageId
                ? {
                  ...msg,
                  id: lastChatMessage?.id || msg.id,
                  text: lastChatMessage.message || msg.text,
                  imageUrl:
                    lastChatMessage.media &&
                      lastChatMessage.message_type === "image"
                      ? lastChatMessage.media
                      : msg.imageUrl,
                  videoUrl:
                    lastChatMessage.media &&
                      lastChatMessage.message_type === "video"
                      ? lastChatMessage.media
                      : msg.videoUrl,
                  reels:
                    lastChatMessage.reels &&
                      lastChatMessage.message_type === "reels"
                      ? lastChatMessage.reels
                      : msg.reels,
                  thumbnailUrl: lastChatMessage.thumbnailUrl || msg.thumbnailUrl,
                  messageType: lastChatMessage.message_type || msg.messageType,
                  time:
                    lastChatMessage.created_at ||
                    new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    }),
                  timestamp: new Date(
                    lastChatMessage.created_at || Date.now()
                  ).getTime(),
                  status: "sent",
                  productID: lastChatMessage.productID || msg.productID,
                  productName: lastChatMessage.productName || msg.productName,
                  productImage: lastChatMessage.productImage || msg.productImage,
                  productType: lastChatMessage.productType || msg.productType,
                  productDescription: lastChatMessage.productDescription || msg.productDescription,
                  productCompanyID: lastChatMessage.productCompanyID || msg.productCompanyID,
                  storeId: lastChatMessage.storeId || msg.storeId,
                  productSubcategorySlug: lastChatMessage.productSubcategorySlug || msg.productSubcategorySlug,
                  productCategoryId: lastChatMessage.productCategoryId || msg.productCategoryId,
                  productCategoryName: lastChatMessage.productCategoryName || msg.productCategoryName,
                  storeimageID: lastChatMessage.storeimageID || msg.storeimageID,
                  storeImageTitle: lastChatMessage.storeImageTitle || msg.storeImageTitle,
                  storeimage: lastChatMessage.storeimage || msg.storeimage,
                  reelID: lastChatMessage.reelID || msg.reelID,
                  reelStoreName: lastChatMessage.reelStoreName || msg.reelStoreName,
                  reelstoreId: lastChatMessage.reelstoreId || msg.reelstoreId,
                  reelTitle: lastChatMessage.reelTitle || msg.reelTitle,
                  categoryStoreID: lastChatMessage.categoryStoreID || msg.categoryStoreID,
                  categoryStoreName: lastChatMessage.categoryStoreName || msg.categoryStoreName,
                  categoryStoreImage: lastChatMessage.categoryStoreImage || msg.categoryStoreImage,
                  storeCategory: lastChatMessage.storeCategory || msg.storeCategory,
                  storecategoryCompanyID: lastChatMessage.storecategoryCompanyID || msg.storecategoryCompanyID,
                  storeCategorySlug: lastChatMessage.storeCategorySlug || msg.storeCategorySlug,
                  storeAddress: lastChatMessage.storeAddress || msg.storeAddress,
                  categoryStoreUserName: lastChatMessage.categoryStoreUserName || msg.categoryStoreUserName,
                  userID: lastChatMessage.userID || msg.userID,
                  userName: lastChatMessage.userName || msg.userName,
                  userProfileImage: lastChatMessage.userProfileImage || msg.userProfileImage,
                }
                : msg
            );
          }

          return [
            ...prev,
            {
              id: lastChatMessage?.id || prev.length + 1,
              text: lastChatMessage.message || "",
              imageUrl:
                lastChatMessage.media &&
                  lastChatMessage.message_type === "image"
                  ? lastChatMessage.media
                  : null,
              videoUrl:
                lastChatMessage.media &&
                  lastChatMessage.message_type === "video"
                  ? lastChatMessage.media
                  : null,
              reels:
                lastChatMessage.reels &&
                  lastChatMessage.message_type === "reels"
                  ? lastChatMessage.reels
                  : null,
              thumbnailUrl: lastChatMessage.thumbnailUrl || null,
              messageType: lastChatMessage.message_type,
              senderId: String(lastChatMessage.sender_id),
              time:
                lastChatMessage.created_at ||
                new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              timestamp: new Date(
                lastChatMessage.created_at || Date.now()
              ).getTime(),
              clientMessageId: lastChatMessage.clientMessageId,
              status: "sent",
              productID: lastChatMessage.productID || null,
              productName: lastChatMessage.productName || null,
              productImage: lastChatMessage.productImage || null,
              productType: lastChatMessage.productType || null,
              productDescription: lastChatMessage.productDescription || null,
              productCompanyID: lastChatMessage.productCompanyID || null,
              storeId: lastChatMessage.storeId || null,
              productSubcategorySlug: lastChatMessage.productSubcategorySlug || null,
              productCategoryId: lastChatMessage.productCategoryId || null,
              productCategoryName: lastChatMessage.productCategoryName || null,
              storeimageID: lastChatMessage.storeimageID || null,
              storeImageTitle: lastChatMessage.storeImageTitle || null,
              storeimage: lastChatMessage.storeimage || null,
              reelID: lastChatMessage.reelID || null,
              reelStoreName: lastChatMessage.reelStoreName || null,
              reelstoreId: lastChatMessage.reelstoreId || null,
              reelTitle: lastChatMessage.reelTitle || null,
              categoryStoreID: lastChatMessage.categoryStoreID || null,
              categoryStoreName: lastChatMessage.categoryStoreName || null,
              categoryStoreImage: lastChatMessage.categoryStoreImage || null,
              storeCategory: lastChatMessage.storeCategory || null,
              storecategoryCompanyID: lastChatMessage.storecategoryCompanyID || null,
              storeCategorySlug: lastChatMessage.storeCategorySlug || null,
              storeAddress: lastChatMessage.storeAddress || null,
              categoryStoreUserName: lastChatMessage.categoryStoreUserName || null,
              userID: lastChatMessage.userID || null,
              userName: lastChatMessage.userName || null,
              userProfileImage: lastChatMessage.userProfileImage || null,
            },
          ];
        });
      }
    }
  }, [lastChatMessage]);

  useEffect(() => {
    if (selectedCard && selectedCard.chat_id && token) {
      const receiverId = selectedCard.participant_id;
      const receiverType = selectedCard.participant_type;
      const wsUrl =
        receiverType === "professional"
          ? webSocketUrlUsersToProffesional(receiverId, token)
          : webSocketUrlUsersToUsersChat(receiverId, token);
      setChatWsUrl(wsUrl);
      sendChatMessage({
        type: "get_chat_history",
        chat_id: selectedCard.chat_id,
      });
      localStorage.setItem("selectedCard", JSON.stringify(selectedCard));
      localStorage.setItem("activeIndex", String(activeIndex));
    }
  }, [selectedCard, token, activeIndex, sendChatMessage]);

  useEffect(() => {
    const restoreFromLocalStorage = () => {
      const storedChatList = localStorage.getItem("chatList");
      const storedSelectedCard = localStorage.getItem("selectedCard");
      const storedActiveIndex = localStorage.getItem("activeIndex");

      if (storedChatList) {
        try {
          const parsedList = JSON.parse(storedChatList);
          setChatList(parsedList);

          if (storedSelectedCard) {
            const parsedCard = JSON.parse(storedSelectedCard);
            setSelectedCard(parsedCard);

            if (storedActiveIndex) {
              const index = Number(storedActiveIndex);
              if (!isNaN(index) && index >= 0 && index < parsedList.length) {
                setActiveIndex(index);
              }
            }
          }
        } catch (e) {
          console.error("Failed to parse localStorage data", e);
          localStorage.removeItem("chatList");
          localStorage.removeItem("selectedCard");
          localStorage.removeItem("activeIndex");
        }
      }
      setIsInitialized(true);
    };

    restoreFromLocalStorage();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedCard]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  useEffect(() => {
    return () => {
      selectedFiles.forEach(
        (fileObj) => fileObj?.url && URL.revokeObjectURL(fileObj?.url)
      );
    };
  }, [selectedFiles]);

  const handleActivateIndex = (index, card) => {
    if (isMobile) setIsMobileViewChatOpen(true);
    setActiveIndex(index);
    setSelectedCard(card);
  };

  const handleToggle = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const handleFileChange = (files) => {
    const validFiles = Array.from(files).slice(
      0,
      MAX_FILES - selectedFiles.length
    );
    if (validFiles.length + selectedFiles.length > MAX_FILES) {
      toast.error(
        `You can only upload a maximum of ${MAX_FILES} files at a time.`
      );
      return;
    }
    setSelectedFiles((prev) => [
      ...prev,
      ...validFiles.map((file) => ({
        file,
        url:
          file.type.startsWith("image/") || file.type.startsWith("video/")
            ? URL.createObjectURL(file)
            : null,
        type: file.type.startsWith("image/")
          ? "image"
          : file.type.startsWith("video/")
            ? "video"
            : "file",
      })),
    ]);
  };

  const handleIconClick = () => {
    fileInputRef.current.click();
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) => {
      const updatedFiles = prev.filter((_, i) => i !== index);
      prev[index]?.url && URL.revokeObjectURL(prev[index].url);
      return updatedFiles;
    });
    if (fileInputRef.current && selectedFiles.length <= 1) {
      fileInputRef.current.value = null;
    }
  };

  const handleSendMessage = async () => {
    if (!selectedCard) return;

    const clientMessageId = uuidv4();
    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (newMessage.trim()) {
      const messageData = {
        type: "send_message",
        chat_id: selectedCard?.chat_id,
        receiver_id: selectedCard.participant_id,
        receiver_type: selectedCard.participant_type,
        message: newMessage,
        message_type: "message",
        clientMessageId,
      };

      if (isWebSocketConnected && selectedCard?.chat_id) {
        sendChatMessage(messageData);
      } else {
        pendingMessages.current.push(messageData);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `temp-${clientMessageId}`,
          text: newMessage,
          imageUrl: null,
          videoUrl: null,
          reels: null,
          thumbnailUrl: null,
          messageType: "message",
          senderId: String(userId),
          time: currentTime,
          timestamp: Date.now(),
          clientMessageId,
          status: isWebSocketConnected ? "sent" : "pending",
          productID: null,
          productName: null,
          productImage: null,
          productType: null,
          productDescription: null,
        },
      ]);
      setNewMessage("");
    }

    if (selectedFiles.length > 0) {
      if (!selectedCard?.chat_id) {
        toast.error("Chat ID not available. Please try again later.");
        return;
      }

      setIsUploading(true);
      const optimisticUpdates = selectedFiles.map((fileObj) => {
        const fileClientMessageId = uuidv4();
        return {
          id: `temp-${fileClientMessageId}`,
          text: "",
          imageUrl: fileObj.type === "image" ? fileObj.url : null,
          videoUrl: fileObj.type === "video" ? fileObj.url : null,
          reels: null,
          thumbnailUrl: null,
          messageType: fileObj.type,
          senderId: String(userId),
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          timestamp: Date.now(),
          clientMessageId: fileClientMessageId,
          status: "uploading",
          productID: null,
          productName: null,
          productImage: null,
          productType: null,
          productDescription: null,
        };
      });

      setMessages((prev) => [...prev, ...optimisticUpdates]);
      for (const [index, fileObj] of selectedFiles.entries()) {
        const fileClientMessageId = optimisticUpdates[index].clientMessageId;
        const formData = new FormData();
        formData.append("file", fileObj.file);
        formData.append("chat_id", selectedCard.chat_id);

        try {
          const response = await new Promise((resolve, reject) => {
            dispatch(
              addProUserUploadImage(formData, (response, error) => {
                if (error) {
                  reject(error);
                } else {
                  resolve(response);
                }
              })
            );
          });
          setMessages((prev) =>
            prev.map((msg) =>
              msg.clientMessageId === fileClientMessageId
                ? {
                  ...msg,
                  id: response.id || msg.id.replace("temp-", ""),
                  imageUrl: response.image || msg.imageUrl,
                  videoUrl: response.video || msg.videoUrl,
                  reels: response.reels || msg.reels,
                  thumbnailUrl: response.thumbnailUrl || msg.thumbnailUrl,
                  messageType: response.message_type || msg.messageType,
                  status: "sent",
                }
                : msg
            )
          );
          const wsMessage = {
            type: "send_message",
            chat_id: selectedCard.chat_id,
            receiver_id: selectedCard.participant_id,
            receiver_type: selectedCard.participant_type,
            message: "",
            message_type: response.message_type || fileObj.type,
            media: response.image || response.video || response.reels,
            clientMessageId: fileClientMessageId,
          };

          if (isWebSocketConnected) {
            sendChatMessage(wsMessage);
          } else {
            pendingMessages.current.push(wsMessage);
          }
        } catch (error) {
          console.error(`Failed to upload file: ${fileObj.file.name}`, error);
          setMessages((prev) =>
            prev.map((msg) =>
              msg?.clientMessageId === fileClientMessageId
                ? { ...msg, status: "failed" }
                : msg
            )
          );
        }
      }

      setIsUploading(false);
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = null;
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const handlePreview = (mediaUrl, messageType) => {
    setPreviewMedia({ url: mediaUrl, type: messageType });
    setPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setPreviewOpen(false);
    setPreviewMedia(null);
  };

  const handleMenuOpen = (event) => {
    setMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleReport = () => {
    if (selectedCard && selectedCard.chat_id) {
      dispatch(
        addProUserReport(
          { chatId: selectedCard.chat_id },
          (response, error) => {
            if (response) {
              toast.success("User reported successfully!");
            } else {
              toast.error("Failed to report user.");
            }
          }
        )
      );
    }
    handleMenuClose();
  };

  const handleBlock = () => {
    if (selectedCard && selectedCard.chat_id) {
      dispatch(
        addProUserBlock({ chatId: selectedCard.chat_id }, (response, error) => {
          if (response) {
            toast.success("User blocked successfully!");
            setChatList((prev) =>
              prev.filter((chat) => chat.chat_id !== selectedCard.chat_id)
            );
            setSelectedCard(null);
            setActiveIndex(0);
            localStorage.removeItem("selectedCard");
            localStorage.removeItem("activeIndex");
          } else {
            toast.error("Failed to block user.");
          }
        })
      );
    }
    handleMenuClose();
  };

  const handleClearAll = () => {
    if (selectedCard && selectedCard.chat_id) {
      dispatch(
        addProUserClearall(
          { chatId: selectedCard.chat_id },
          (response, error) => {
            if (response) {
              toast.success("Chat cleared successfully!");
              setMessages([]);
              setChatList((prev) =>
                prev.filter((chat) => chat.chat_id !== selectedCard.chat_id)
              );
              setSelectedCard(null);
              setActiveIndex(0);
              localStorage.removeItem("selectedCard");
              localStorage.removeItem("activeIndex");
            } else {
              toast.error("Failed to clear chat.");
            }
          }
        )
      );
    }
    handleMenuClose();
  };

  const getImageSrc = (card) => {
    if (!card.chat_id) {
      return { isAvatar: false, src: "/assets/chatboximg/default.jpeg" };
    }
    if (
      !card.participant_profile_image ||
      card.participant_profile_image === ""
    ) {
      return { isAvatar: true, src: null };
    }
    return { isAvatar: false, src: card.participant_profile_image };
  };

  const handleStartNewChat = (user) => {
    const tempChatId = uuidv4();
    const newChat = {
      chat_id: tempChatId,
      participant_id: user?.id,
      participant_username: user?.username,
      participant_profile_image: user?.profileImage,
      participant_type: "user",
      last_message: "",
      last_message_time: "",
    };
    const existingChatIndex = chatList?.findIndex(
      (chat) => chat?.participant_id === user?.id
    );

    if (existingChatIndex !== -1) {
      handleActivateIndex(existingChatIndex, chatList[existingChatIndex]);
    } else {
      setChatList((prev) => [newChat, ...prev]);
      setActiveIndex(0);
      setSelectedCard(newChat);
    }
    setShowFollowFriends(false);
    if (isMobile) setIsMobileViewChatOpen(true);
  };

  // const handleProductClick = (product) => {
  //   console.log("Product clicked:", product);
  //   router.push(`/product/${product.productID}`);
  //   // toast.info(`Viewing product: ${product.productName}`);
  // };

  const handleProductClick = (item) => {
    console.log("Product clicked:", item);
    // return;
    const { storeId, companyId, category, subcategory, productCategoryName, productID, productSubcategorySlug, productCompanyID, categoryStoreID, storeCategory, storeCategorySlug } = item;

    let route = "";

    if (item.messageType === "reels") {
      route = `/reels`;
    } else if (item.messageType === "storeimage" || item.messageType === "categorystore") {
      if (storeCategorySlug === "food_drink") {
        route = `/ProductDetails/foodDrinkProductDetail?companyId=${encodeURIComponent(
          categoryStoreID
        )}&categorySlugs=${encodeURIComponent(storeCategorySlug)}`;
      } else {
        route = `/ProductDetails?companyId=${encodeURIComponent(
          categoryStoreID
        )}&categorySlugs=${encodeURIComponent(
          storeCategorySlug
        )}&subCategoryslugs=${encodeURIComponent(subcategory)}`;
      }
    } else if (item.messageType === "product") {
      // Mapping subcategory to correct route
      const categoryRoutes = {
        // food_drink: "",
        travel: "travelHotelDetails",
        travel: "travelCruiseDetails",
        art_and_culture: "artAndCultures",
        relaxation: "relaxationDetails",
        aesthetics: "aestheticsDetails",
        product_purchase: "productPurchase",
        music: "musicConsert",
        music: "nightClubes",
        experiences: "experiencesCategory/amusementParks",
        experiences: "experiencesCategory/activitiesForChildren",
        experiences: "experiencesCategory/sports",
        experiences: "experiencesCategory/events",
        experiences: "experiencesCategory/workshops",
        experiences: "experiencesCategory/guidedTours",
        experiences: "experiencesCategory/nauticalActivity",
        experiences: "experiencesCategory/personalizedCourse",
        experiences: "experiencesCategory/experiences",
        experiences: "experiencesCategory/animalEncounters"
      };
      if (productCategoryName === "Travel") {
        const travelSubcategoryRoutes = {
          "hotels": "travelHotelDetails",
          "cruises": "travelCruiseDetails",
          // Add more travel subcategories as needed
        };
        const travelRoute = travelSubcategoryRoutes[productSubcategorySlug] || "travelHotelDetails";
        route = `/Tabbing/${travelRoute}?productId=${encodeURIComponent(
          productID
        )}&categorySlugs=${encodeURIComponent(
          "travel"
        )}&subCategoryslugs=${encodeURIComponent(productSubcategorySlug)}&companyID=${encodeURIComponent(productCompanyID)}`;
      } else {
        const tabbingPage = categoryRoutes[productCategoryName] || "experiencesCategory/experiences";
        route = `/Tabbing/${tabbingPage}?productId=${encodeURIComponent(
          productID
        )}&categorySlugs=${encodeURIComponent(
          productCategoryName.toLowerCase().replace(/\s+/g, '_')
        )}&subCategoryslugs=${encodeURIComponent(productSubcategorySlug)}`;
      }
    } else {
      route = `/reels`;
    }

    console.log("Navigating to:", route);
    router.push(route);
    //   const tabbingPage = subcategoryRoutes[category];
    //   if (tabbingPage) {
    //     route = `/Tabbing/${tabbingPage}?productId=${encodeURIComponent(
    //       item.productID
    //     )}&categorySlugs=${encodeURIComponent(
    //       category
    //     )}&subCategoryslugs=${encodeURIComponent(subcategory)}`;
    //   } else {
    //     route = `/reels`;
    //   }
    // } else {
    //   route = `/reels`;
    // }
    // router.push(route);
  };

  // const handleStoreClick = (store) => {
  //   console.log("Store clicked:", store);
  //   // Example: router.push(`/store/${store.storeId}`);
  //   toast.info(`Viewing store: ${store.storeImageTitle || store.storeName}`);
  // };

  // const handleCategoryStoreClick = (categoryStore) => {
  //   console.log("Category store clicked:", categoryStore);
  //   // Example: router.push(`/category-store/${categoryStore.categoryStoreID}`);
  //   toast.info(`Viewing category store: ${categoryStore.categoryStoreName}`);
  // };

  const handleUserClick = (user) => {
    console.log("User clicked:", user);
    // Example: router.push(`/profile/${user.userID}`);
    toast.info(`Viewing user: ${user.userName}`);
  };

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <MsgContainer
            sx={{
              pb: {
                xs: 0,
                sm: 0,
                md: "20px",
                lg: "20px",
              },
            }}
          >
            <ChatListContainer
              open={!isMobile || openClass}
              sx={{
                display: isMobile && isMobileViewChatOpen ? "none" : "block",
              }}
            >
              <Box sx={{
                p: { xs: 1, sm: 2 },
                display: "flex",
                alignItems: "center"
              }}>
                {showFollowFriends ? (
                  <>
                    <IconButton onClick={() => setShowFollowFriends(false)}>
                      <KeyboardArrowLeftOutlinedIcon />
                    </IconButton>
                    <Typography
                      sx={{
                        flexGrow: 1,
                        textAlign: 'center',
                        ml: -6,
                        fontSize: { md: "20px", sm: "20px", xs: "18px" }
                      }}
                      fontWeight={700}
                    >
                      {t("Messages.newmwssage")}
                    </Typography>
                  </>
                ) : (
                  <>
                    <Typography sx={{ flexGrow: 1, fontSize: { md: "20px", sm: "20px", xs: "18px" } }}
                      fontWeight={700}>
                      {t("Messages.title")}
                    </Typography>
                    <IconButton onClick={() => setShowFollowFriends(true)}>
                      <LiaEdit />
                    </IconButton>
                  </>
                )}
              </Box>
              {showFollowFriends ? (
                <FollowFriends
                  onClose={() => setShowFollowFriends(false)}
                  onStartChat={handleStartNewChat}
                />
              ) : (
                <>
                  {isLoading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                      <CircularProgress style={{ color: "#00C29B" }} />
                    </Box>
                  ) : isInitialized && chatList?.length === 0 ? (
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Image
                          src="/chatImage.png"
                          width={200}
                          height={200}
                          alt="No messages"
                        />
                      </Box>
                      <Box className="text-center">
                        <Typography variant="h6" sx={{ mb: 1 }}>
                          {t("Messages. ")}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {t("Messages.noMessFound")}
                        </Typography>
                      </Box>
                    </Box>
                  ) : (
                    chatList?.map((card, index) => {
                      const isDynamic = !!card.chat_id;
                      const message = isDynamic ? card?.last_message || "" : "";
                      const words = message.split(" ");
                      const shortMessage = words.slice(0, 3).join(" ");
                      const isGroup = isDynamic
                        ? card.participant_type !== "professional"
                        : false;
                      const imageData = getImageSrc(card);
                      return (
                        <ChatBox
                          key={isDynamic ? card?.chat_id : index}
                          active={activeIndex === index}
                          onClick={() => handleActivateIndex(index, card)}
                        >
                          <Box sx={{ mr: 2 }}>
                            {imageData?.isAvatar ? (
                              <Avatar
                                sx={{ width: 60, height: 60, borderRadius: "15px" }}
                                alt={card?.participant_username || "/dummyImage.png"}
                              />
                            ) : (
                              <Image
                                style={{ borderRadius: "15px", objectFit: "cover" }}
                                src={imageData?.src}
                                height={60}
                                width={60}
                                alt="User"
                                decoding="async"
                                loading="lazy"
                              />
                            )}
                          </Box>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Box
                              sx={{ display: "flex", alignItems: "center", gap: 1 }}
                            >
                              {isGroup ? (
                                <>
                                  <Image
                                    src="/assets/chatboximg/groupIcon.png"
                                    height={21}
                                    width={21}
                                    alt="Group"
                                    decoding="async"
                                    loading="lazy"
                                  />
                                  <Typography variant="subtitle1" noWrap>
                                    {isDynamic
                                      ? card?.participant_username || "Group Chat"
                                      : "Unknown"}
                                  </Typography>
                                </>
                              ) : (
                                <>
                                  <FaUserAlt
                                    style={{ width: "21px", height: "21px" }}
                                  />
                                  <Typography variant="subtitle1" noWrap>
                                    {isDynamic
                                      ? card?.participant_username
                                      : "Unknown"}
                                  </Typography>
                                </>
                              )}
                            </Box>
                            <Box
                              sx={{ display: "flex", alignItems: "center", mt: 1 }}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                noWrap
                                sx={{ flex: 1 }}
                              >
                                {expandedIndex === index
                                  ? message
                                  : `${shortMessage} `}
                                {words.length > 3 && (
                                  <span
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleToggle(index);
                                    }}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {expandedIndex === index ? "..." : "..."}
                                  </span>
                                )}
                                {isDynamic ? card?.last_message_time : ""}
                              </Typography>
                            </Box>
                          </Box>
                        </ChatBox>
                      );
                    })
                  )}
                </>
              )}
            </ChatListContainer>
            {selectedCard && (
              <MessagePageContainer
                sx={{
                  display: isMobile && !isMobileViewChatOpen ? "none" : "flex",
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: "1px solid #e0e0e0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      "@media (max-width: 600px)": {
                        position: "fixed",
                        zIndex: 1,
                        width: "100%",
                        background: "white",
                        marginTop: "-32px",
                      },
                    }}
                  >
                    {isMobile && (
                      <IconButton onClick={handleBackToChatList}>
                        <ArrowBackIcon />
                      </IconButton>
                    )}
                    {getImageSrc(selectedCard).isAvatar ? (
                      <Avatar
                        sx={{ width: 50, height: 50 }}
                        alt={selectedCard.participant_username || "User header"}
                      />
                    ) : (
                      <Image
                        style={{ borderRadius: "50%", objectFit: "cover" }}
                        src={getImageSrc(selectedCard).src}
                        height={50}
                        width={50}
                        alt="User header"
                        decoding="async"
                        loading="lazy"
                      />
                    )}
                    <Typography variant="h6">
                      {selectedCard.chat_id
                        ? selectedCard.participant_username
                        : "Unknown"}
                    </Typography>
                  </Box>
                  <IconButton onClick={handleMenuOpen}>
                    <MoreVert />
                  </IconButton>
                  <Menu
                    anchorEl={menuAnchorEl}
                    open={Boolean(menuAnchorEl)}
                    onClose={handleMenuClose}
                  >
                    <MenuItem onClick={handleBlock}> {t("Messages.Block")}</MenuItem>
                    <MenuItem onClick={handleReport}>{t("Messages.Report")}</MenuItem>
                    <MenuItem onClick={handleClearAll}>{t("Messages.ClearAll")}</MenuItem>
                  </Menu>
                </Box>
                <MessageWrapper
                  ref={messagesContainerRef}
                  sx={{
                    maxHeight: {
                      xs: "66vh",
                      sm: "100%",
                      md: "100%",
                      lg: "100%",
                    },
                  }}
                >
                  {messages.map((msg) => {
                    const isCurrentUser =
                      String(msg?.senderId) === String(userId);
                    return (
                      <Box
                        key={msg?.id || msg?.clientMessageId}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: isCurrentUser ? "flex-end" : "flex-start",
                          mb: 1,
                        }}
                      >
                        {msg?.imageUrl && msg?.messageType === "image" ? (
                          <Box
                            // onClick={() =>
                            //   handlePreview(msg?.imageUrl, "image")
                            // }
                            sx={{ cursor: "pointer" }}
                          >
                            <Image
                              src={msg?.imageUrl}
                              alt="Sent image"
                              width={200}
                              height={200}
                              style={{ borderRadius: 8 }}
                            />
                          </Box>
                        ) : msg.videoUrl && msg.messageType === "video" ? (
                          <Box
                            onClick={() =>
                              handlePreview(msg?.videoUrl, "video")
                            }
                            sx={{ cursor: "pointer" }}
                          >
                            <video
                              src={msg?.videoUrl}
                              width={200}
                              height={200}
                              style={{ borderRadius: 8 }}
                              controls
                            />
                          </Box>
                        ) : msg?.reels && msg.messageType === "reels" ? (
                          <Box
                            onClick={() =>
                              handleProductClick(msg)
                            }
                            sx={{ cursor: "pointer" }}
                          >
                            <video
                              src={msg?.reels}
                              width={200}
                              height={200}
                              style={{ borderRadius: 8 }}
                              controls
                              poster={msg.thumbnailUrl}
                            />
                          </Box>
                        ) : msg?.productID && msg.messageType === "product" ? (
                          <ProductMessageBubble
                            isCurrentUser={isCurrentUser}
                            onClick={() => handleProductClick(msg)}
                          >
                            <Box sx={{
                              position: 'relative', width: 200, height: 250
                            }}>
                              <Image
                                src={msg.productImage}
                                alt={msg.productName}
                                width={200}
                                height={250}
                                style={{
                                  borderRadius: "10px",
                                  objectFit: "cover",
                                  marginBottom: "-4px"
                                }}
                              />
                              <Box sx={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                right: 0,
                                zIndex: 1,
                                color: "white",
                                textAlign: "left",
                                p: 1.5,
                              }}>
                                <Typography variant="subtitle2" fontWeight="bold" sx={{
                                  color: 'white', lineHeight: 1.2,
                                  display: '-webkit-box',
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                  fontSize: "18px",
                                  overflow: 'hidden',
                                  overflow: "hidden",
                                  width: 180,
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}>
                                  {msg.productName}
                                </Typography>
                                {msg.productCategoryName && (
                                  <Typography variant="caption" fontWeight="bold" sx={{ opacity: 0.7, color: 'white' }}>
                                    {msg.productCategoryName}
                                  </Typography>
                                )}
                              </Box>
                              <IconButton
                                size="small"
                                sx={{
                                  position: "absolute",
                                  top: 8,
                                  left: 8,
                                  color: "white",
                                  fontSize: "10px",
                                  height: "20px",
                                  zIndex: 2
                                }}
                              >
                                <HandHelping style={{ color: "white", transform: "rotate(25deg)", }} />
                              </IconButton>
                            </Box>
                          </ProductMessageBubble>
                        ) : msg?.storeimageID && msg.messageType === "storeimage" ? (
                          <StoreMessageBubble
                            isCurrentUser={isCurrentUser}
                            onClick={() => handleProductClick(msg)}
                          >
                            {/* <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Image
                                src={msg.storeimage}
                                alt={msg.storeImageTitle || "Store Image"}
                                width={200}
                                height={150}
                                style={{
                                  borderRadius: "8px",
                                  objectFit: "cover",
                                  marginBottom: "8px"
                                }}
                              />
                              <Typography variant="subtitle2" fontWeight="bold">
                                {msg.storeImageTitle || "Store Image"}
                              </Typography>
                            </Box> */}
                            <Box sx={{
                              position: 'relative', width: 200, height: 150
                            }}>
                              <Image
                                src={msg.storeimage}
                                alt={msg.storeImageTitle || "Store Image"}
                                width={200}
                                height={150}
                                style={{
                                  borderRadius: "10px",
                                  objectFit: "cover",
                                  marginBottom: "-4px"
                                }}
                              />
                              <Box sx={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                right: 0,
                                zIndex: 1,
                                color: "white",
                                textAlign: "left",
                                p: 1.5,
                              }}>
                                <Typography variant="subtitle2" fontWeight="bold" sx={{
                                  color: 'white', lineHeight: 1.2,
                                  display: '-webkit-box',
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                  overflow: 'hidden',
                                  overflow: "hidden",
                                  width: 180,
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  fontSize: "16px"
                                }}>
                                  {msg.storeImageTitle || "Store Image"}
                                </Typography>
                                {msg.storeCategory && (
                                  <Typography variant="caption" fontWeight="bold" sx={{ opacity: 1, color: 'white' }}>
                                    {msg.storeCategory}
                                  </Typography>
                                )}
                              </Box>
                              <IconButton
                                size="small"
                                sx={{
                                  position: "absolute",
                                  top: 8,
                                  left: 8,
                                  color: "white",
                                  fontSize: "10px",
                                  height: "20px",
                                  zIndex: 2
                                }}
                              >
                                <HandHelping style={{ color: "white" }} />
                              </IconButton>
                            </Box>
                          </StoreMessageBubble>
                        ) : msg?.categoryStoreID && msg.messageType === "categorystore" ? (
                          <CategoryStoreMessageBubble
                            isCurrentUser={isCurrentUser}
                            onClick={() => handleProductClick(msg)}
                          >
                            {/* <Box sx={{ display: "flex", flexDirection: "column" }}>
                              <Image
                                src={msg.categoryStoreImage}
                                alt={msg.categoryStoreName}
                                width={200}
                                height={150}
                                style={{
                                  borderRadius: "8px",
                                  objectFit: "cover",
                                  marginBottom: "8px"
                                }}
                              />
                              <Typography variant="subtitle2" fontWeight="bold">
                                {msg.categoryStoreName}
                              </Typography>
                              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                                {msg.storeCategory}
                              </Typography>
                              {msg.storeAddress && (
                                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                                  {msg.storeAddress}
                                </Typography>
                              )}
                            </Box> */}
                            <Box sx={{
                              position: 'relative', width: 200, height: 120
                            }}>
                              <Image
                                src={msg.categoryStoreImage}
                                alt={msg.categoryStoreName}
                                width={200}
                                height={120}
                                style={{
                                  borderRadius: "10px",
                                  objectFit: "cover",
                                  marginBottom: "-4px"
                                }}
                              />
                              <Box sx={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                right: 0,
                                zIndex: 1,
                                color: "white",
                                textAlign: "left",
                                p: 1,
                              }}>
                                <Typography variant="subtitle2" fontWeight="bold" sx={{
                                  color: 'white', lineHeight: 1.2,
                                  display: '-webkit-box',
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                  overflow: "hidden",
                                  width: 180,
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  fontSize: "16px"
                                }}>
                                  {msg.categoryStoreName}
                                </Typography>
                                {msg.storeCategory && (
                                  <Typography variant="caption" fontWeight="bold" sx={{ opacity: 1, color: 'white' }}>
                                    {msg.storeCategory}
                                  </Typography>
                                )}
                              </Box>
                              <IconButton
                                size="small"
                                sx={{
                                  position: "absolute",
                                  top: 8,
                                  left: 8,
                                  color: "white",
                                  fontSize: "10px",
                                  height: "20px",
                                  zIndex: 2
                                }}
                              >
                                <Store style={{ color: "white" }} />
                              </IconButton>
                            </Box>
                          </CategoryStoreMessageBubble>
                        ) : msg?.userID && msg.messageType === "user" ? (
                          <UserMessageBubble
                            isCurrentUser={isCurrentUser}
                            onClick={() => handleUserClick(msg)}
                          >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              {msg.userProfileImage ? (
                                <Image
                                  src={msg.userProfileImage}
                                  alt={msg.userName}
                                  width={40}
                                  height={40}
                                  style={{ borderRadius: "50%" }}
                                />
                              ) : (
                                <Avatar sx={{ width: 40, height: 40 }}>
                                  {msg.userName ? msg.userName.charAt(0) : "U"}
                                </Avatar>
                              )}
                              <Typography variant="subtitle2" fontWeight="bold">
                                {msg.userName}
                              </Typography>
                            </Box>
                          </UserMessageBubble>
                        ) : msg?.messageType === "file" ? (
                          <MessageBubble isCurrentUser={isCurrentUser}>
                            <a
                              href={msg?.imageUrl || msg?.videoUrl || msg?.reels}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                color: isCurrentUser ? "white" : "blue",
                                textDecoration: "underline",
                              }}
                            >
                              {t("Messages.viewFile")}
                            </a>
                          </MessageBubble>
                        ) : (
                          <MessageBubble isCurrentUser={isCurrentUser}>
                            <Typography variant="body2">{msg?.text}</Typography>
                          </MessageBubble>
                        )}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            mt: 0.5,
                          }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            {msg?.time}
                          </Typography>
                          {isCurrentUser && msg.status === "sent" && (
                            <FiCheck
                              style={{ color: "green", fontSize: "12px" }}
                            />
                          )}
                          {isCurrentUser && msg.status === "failed" && (
                            <Typography variant="caption" color="error">
                              {t("Messages.failed")}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </MessageWrapper>

                {selectedFiles?.length > 0 && (
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 1,
                      p: 2,
                      borderTop: "1px solid #e0e0e0",
                    }}
                  >
                    {selectedFiles?.map((fileObj, index) => (
                      <Box
                        key={index}
                        sx={{ position: "relative", width: 100, height: 100 }}
                      >
                        {isUploading ? (
                          <>
                            {fileObj?.url && fileObj?.type === "image" ? (
                              <Image
                                src={fileObj?.url}
                                alt="Preview"
                                width={100}
                                height={100}
                                style={{ borderRadius: 8, opacity: 0.5 }}
                              />
                            ) : fileObj?.url && fileObj?.type === "video" ? (
                              <video
                                src={fileObj?.url}
                                width={100}
                                height={100}
                                style={{ borderRadius: 8, opacity: 0.5 }}
                              />
                            ) : (
                              <Box
                                sx={{
                                  p: 1,
                                  bgcolor: "grey.200",
                                  borderRadius: 2,
                                  opacity: 0.5,
                                  height: "100%",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <Typography variant="body2" noWrap>
                                  {fileObj.file.name}
                                </Typography>
                              </Box>
                            )}
                            <Box
                              sx={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                              }}
                            >
                              <CircularProgress style={{ color: "#00C29B" }} />
                            </Box>
                          </>
                        ) : (
                          <>
                            {fileObj.url && fileObj.type === "image" ? (
                              <Image
                                src={fileObj.url}
                                alt="Preview"
                                width={100}
                                height={100}
                                style={{ borderRadius: 8 }}
                              />
                            ) : fileObj.url && fileObj.type === "video" ? (
                              <video
                                src={fileObj.url}
                                width={100}
                                height={100}
                                style={{ borderRadius: 8 }}
                              />
                            ) : (
                              <Box
                                sx={{
                                  p: 1,
                                  bgcolor: "grey.200",
                                  borderRadius: 2,
                                  height: "100%",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <Typography variant="body2" noWrap>
                                  {fileObj.file.name}
                                </Typography>
                              </Box>
                            )}
                            <IconButton
                              onClick={() => removeFile(index)}
                              sx={{
                                position: "absolute",
                                top: 0,
                                right: 0,
                                bgcolor: "rgba(0, 0, 0, 0.7)",
                                width: 24,
                                height: 24,
                                "&:hover": {
                                  bgcolor: "rgba(0, 0, 0, 0.9)",
                                },
                              }}
                            >
                              <Typography color="white" sx={{ fontSize: 12 }}>
                                X
                              </Typography>
                            </IconButton>
                          </>
                        )}
                      </Box>
                    ))}
                  </Box>
                )}

                <Box
                  sx={{
                    p: 2,
                    display: "flex",
                    alignItems: "center",
                    borderTop: "1px solid #e0e0e0",
                    "@media (max-width: 600px)": {
                      position: "sticky",
                      zIndex: 1,
                      width: "100%",
                      background: "white",
                    },
                  }}
                >
                  <IconButton
                    onClick={handleIconClick}
                    sx={{
                      bgcolor: "#00C29B",
                      color: "white",
                      mr: 1,
                      "&:hover": {
                        bgcolor: "#3a9a6d",
                      },
                    }}
                  >
                    <FaPlus size={18} />
                  </IconButton>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    multiple
                    accept="image/*,video/*,*/*"
                    onChange={(e) => handleFileChange(e.target.files)}
                  />
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder={t("Messages.messageInput")}
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isUploading}
                    size="small"
                    sx={{
                      mr: 1,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "20px",
                        height: "40px",
                      },
                    }}
                  />
                  <IconButton
                    onClick={handleSendMessage}
                    disabled={
                      isUploading ||
                      (!newMessage?.trim() && selectedFiles?.length === 0)
                    }
                    sx={{
                      bgcolor: "#00C29B",
                      color: "white",
                      "&:hover": {
                        bgcolor: "#3a9a6d",
                      },
                      "&:disabled": {
                        bgcolor: "#e0e0e0",
                      },
                    }}
                  >
                    <MdSend size={18} />
                  </IconButton>
                </Box>
              </MessagePageContainer>
            )}
          </MsgContainer>

          <Modal open={previewOpen} onClose={handleClosePreview}>
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                bgcolor: "background.paper",
                boxShadow: 24,
                borderRadius: 2,
                p: 2,
                outline: "none",
                maxWidth: "90vw",
                maxHeight: "90vh",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {previewMedia?.type === "image" ? (
                <Image
                  src={previewMedia.url}
                  alt="Preview"
                  width={600}
                  height={600}
                  style={{ objectFit: "contain", maxHeight: "80vh" }}
                />
              ) : previewMedia?.type === "video" ? (
                <video
                  src={previewMedia.url}
                  controls
                  style={{ maxHeight: "80vh", width: "auto" }}
                />
              ) : null}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <Button
                  onClick={handleClosePreview}
                  sx={{
                    width: 150,
                    bgcolor: "#ff0000",
                    color: "white",
                    "&:hover": {
                      bgcolor: "#ff0000",
                    },
                  }}
                >
                  {t("Messages.close")}
                </Button>
              </Box>
            </Box>
          </Modal>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            closeOnClick
            pauseOnHover
          />
        </Container>
      </div >
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default MessageBox;