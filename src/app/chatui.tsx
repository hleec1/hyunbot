"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

const ChatUI: React.FC = () => {
  const [messages, setMessages] = useState<
    { text: string; sender: "user" | "bot" }[]
  >([]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLUListElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { text: input, sender: "user" }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "This is a bot response.", sender: "bot" },
      ]);
    }, 600);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSend();
  };

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Box
      sx={{
      position: "fixed",
      inset: 0,
      width: "100vw",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      bgcolor: "#23272f",
      m: 0,
      p: 0,
      borderRadius: 0,
      boxShadow: "none",
      }}
    >
      <Paper
      elevation={0}
      sx={{
        flex: 1,
        p: 0,
        bgcolor: "transparent",
        overflow: "auto",
        borderRadius: 0,
      }}
      >
      <Box sx={{ p: { xs: 2, sm: 3 }, pb: 0, bgcolor: "#d3d3d348", background: 'linear-gradient(to bottom, #000000ff, #23272f)'}}>
        <Typography
        variant="h6"
        sx={{ color: "#fff", fontWeight: 700, letterSpacing: 1 }}
        >
        Hyun Bot
        </Typography>
      </Box>
      <List
        ref={listRef}
        sx={{
        px: { xs: 1, sm: 3 },
        py: 0,
        height: "calc(100% - 56px)",
        width: "50%",
        mx: "auto",
        overflowY: "auto",
        bgcolor: "blue",
        }}
      >
        {messages.map((msg, idx) => (
        <ListItem
          key={idx}
          sx={{
          justifyContent:
            msg.sender === "user" ? "flex-start" : "flex-start",
          display: "flex",
          px: 0,
          }}
          disableGutters
        >
          {msg.sender === "bot" && (
          <ListItemAvatar sx={{ minWidth: 36, mr: 1 }}>
            <Avatar sx={{ bgcolor: "#10a37f", width: 32, height: 32 }}>
            HJ
            </Avatar>
          </ListItemAvatar>
          )}
          <ListItemText
          primary={
            <Box
            sx={{
              bgcolor:
              msg.sender === "user"
                ? "#0a84ff"
                : "rgba(52,53,65,1)",
              color: msg.sender === "user" ? "#fff" : "#ececf1",
              px: 2,
              py: 1.2,
              borderRadius: 2,
              maxWidth: { xs: "80vw", sm: 420 },
              fontSize: 16,
              boxShadow:
              msg.sender === "user"
                ? "0 2px 8px rgba(10,132,255,0.08)"
                : "0 2px 8px rgba(52,53,65,0.08)",
              wordBreak: "break-word",
              justifyContent : msg.sender === "user" ? "flex-end" : "flex-start",
            }}
            >
            {msg.text}
            </Box>
          }
          sx={{
            textAlign: msg.sender === "user" ? "right" : "left",
            m: 0,
            ml: msg.sender === "user" ? 6 : 0,
            mr: msg.sender === "user" ? 0 : 1,
          }}
          />
          {msg.sender === "user" && (
          <Box sx={{ width: 36, ml: 1 }} /> // Spacer for alignment
          )}
        </ListItem>
        ))}
      </List>
      </Paper>
      <Box
      sx={{
        display: "flex",
        p: { xs: 1, sm: 2 },
        bgcolor: "#343541",
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      }}
      >
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Send a message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleInputKeyDown}
        size="small"
        sx={{
        bgcolor: "#40414f",
        input: { color: "#fff" },
        "& .MuiOutlinedInput-root": {
          "& fieldset": { borderColor: "#565869" },
          "&:hover fieldset": { borderColor: "#10a37f" },
          "&.Mui-focused fieldset": { borderColor: "#10a37f" },
        },
        }}
      />
      <IconButton
        color="primary"
        onClick={handleSend}
        sx={{
        ml: 1,
        bgcolor: "#10a37f",
        color: "#fff",
        "&:hover": { bgcolor: "#13c08a" },
        alignSelf: "center",
        height: 40,
        width: 40,
        }}
      >
        <SendIcon />
      </IconButton>
      </Box>
    </Box>
  );
};

export default ChatUI;