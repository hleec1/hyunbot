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
  Grid,
  Icon,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from '@mui/icons-material/SmartToy';

const ChatUI: React.FC = () => {
  const [messages, setMessages] = useState<
    { text: string; sender: "user" | "bot" }[]
  >([]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLUListElement>(null);

  const handleSend = async() => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { text: input, sender: "user" }]);
    const userMessage = input; // Store the message before clearing input
    setInput("");
    const res = await fetch("/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });
    const data = await res.json();
    if (data.reply) {
      setMessages((prev) => [...prev, {text: data.reply , sender: "bot"}]);
    }
    // setTimeout(() => {
    //   setMessages((prev) => [
    //     ...prev,
    //     { text: "Hello, I am Hyun bot, I am here to answer all of your questions about myself and show you what do I have to offer.", sender: "bot" },
    //   ]);
    // }, 600);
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography
            variant="h5"
            sx={{ color: "#fff", fontWeight: 700, letterSpacing: 1 }}
          >
            Hyun Bot
          </Typography>
          <SmartToyIcon sx={{ color: "white" }} />
        </Box>
      </Box>
      <Grid
        container
        sx={{
          height: "calc(100% - 56px)",
          width: "60%",
          bgcolor: "transparent",
          overflowY: "auto",
          mx: "auto", // centers horizontally
          my: "auto", // centers vertically if parent allows
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
      <List
        ref={listRef}
        sx={{
          px: { xs: 1, sm: 3 },
          py: 0,
          height: "calc(100% - 56px)",
          width: "100%",
          overflowY: "auto",
          bgcolor: "transparent",
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {messages.map((msg, idx) => (
          <ListItem
        key={idx}
        sx={{
          display: "flex",
          justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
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
        <Box
          sx={{
            bgcolor: msg.sender === "user" ? "#0a84ff" : "rgba(52,53,65,1)",
            color: msg.sender === "user" ? "#fff" : "#ececf1",
            px: 2,
            py: 1.2,
            borderRadius: 2,
            maxWidth: { xs: "80vw", sm: 600 },
            fontSize: 16,
            boxShadow:
          msg.sender === "user"
            ? "0 2px 8px rgba(10,132,255,0.08)"
            : "0 2px 8px rgba(52,53,65,0.08)",
            wordBreak: "break-word",
            
            ml: msg.sender === "user" ? "auto" : 0,
            mr: msg.sender === "bot" ? "auto" : 0,
          }}
        >
          {msg.text}
        </Box>
        {msg.sender === "user" && (
          <Box sx={{ width: 5, ml: 1 }} /> // Spacer for alignment
        )}
        {msg.sender === "user" && (
          <ListItemAvatar sx={{ minWidth: 36, mr: 1 }}>
            <Avatar sx={{ bgcolor: "#d6106dff", width: 32, height: 32 }}>
          U
            </Avatar>
          </ListItemAvatar>
        )}
          </ListItem>
        ))}
      </List>
      </Grid>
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
