"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Stack,
} from "@mui/material";

interface LanguageSelectorProps {
  onSelect: (lang: string) => void;
}

const languages = [
  { code: "en", label: "English" },
  { code: "ko", label: "한국어 (Korean)" },
  { code: "es", label: "Español (Spanish)" },
];

export default function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true); // always open on load instead of local storage (component state instead of local for deployment)
  }, []);

  const handleSelect = (lang: string) => {
    onSelect(lang); // just pass up
    setOpen(false); // close after selection
  };

  return (
    <Dialog open={open}>
      <DialogTitle>Select Chatbot Language</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 2 }}>
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant="contained"
              onClick={() => handleSelect(lang.code)}
            >
              {lang.label}
            </Button>
          ))}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}