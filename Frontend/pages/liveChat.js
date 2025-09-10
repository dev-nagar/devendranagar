import { useState } from "react";
import { Box, IconButton, TextField, Button, Typography } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";

const LiveChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ text: "Hi! How can I help?", sender: "bot" }]);
    const [newMessage, setNewMessage] = useState("");

    // Toggle Chat Box
    const toggleChat = () => setIsOpen(!isOpen);

    const botResponses = ["How can I help you?","Thank you for your message!"];

    // Handle Sending Message
    const sendMessage = () => {
        if (newMessage.trim() === "") return;

        setMessages([...messages, { text: newMessage, sender: "user" }]);
        setNewMessage("");
        setTimeout(() => {
            setMessages((prev) => [...prev,
            { text: botResponses[Math.floor(Math.random() * botResponses.length)], sender: "bot" }
            ]);
        }, 1000);
    };

    return (
        <>
            {/* Floating Live Chat Button */}
            <IconButton
                onClick={toggleChat}
                sx={{
                    position: "fixed",
                    bottom: 20,
                    right: 20,
                    backgroundColor: "#00C29B",
                    color: "white",
                    "&:hover": { backgroundColor: "#3a945f" },
                }}
            >
                <ChatIcon />
            </IconButton>

            {/* Chat Box */}
            {isOpen && (
                <Box
                    sx={{
                        position: "fixed",
                        bottom: 80,
                        right: 20,
                        width: 320,
                        height: 400,
                        backgroundColor: "white",
                        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
                        borderRadius: "8px",
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                    }}
                >
                    {/* Chat Header */}
                    <Box sx={{ backgroundColor: "#00C29B", p: 2, display: "flex", justifyContent: "space-between", alignItems: "center", color: "white" }}>
                        <Typography variant="h6">Live Chat</Typography>
                        <IconButton size="small" onClick={toggleChat} sx={{ color: "white" }}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    {/* Chat Messages */}
                    <Box sx={{ flexGrow: 1, p: 2, overflowY: "auto" }}>
                        {messages.map((msg, index) => (
                            <Box
                                key={index}
                                sx={{
                                    textAlign: msg.sender === "user" ? "right" : "left",
                                    mb: 1,
                                }}
                            >
                                <Typography
                                    sx={{
                                        display: "inline-block",
                                        padding: "8px 12px",
                                        borderRadius: "10px",
                                        backgroundColor: msg.sender === "user" ? "#00C29B" : "#f1f1f1",
                                        color: msg.sender === "user" ? "white" : "black",
                                    }}
                                >
                                    {msg.text}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    {/* Chat Input */}
                    <Box sx={{ display: "flex", p: 2, borderTop: "1px solid #ddd" }}>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        />
                        <Button onClick={sendMessage} sx={{ ml: 1, color: "#00C29B" }}>
                            <SendIcon />
                        </Button>
                    </Box>
                </Box>
            )}
        </>
    );
};

export default LiveChat;
