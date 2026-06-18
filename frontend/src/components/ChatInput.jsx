import {
  Box,
  Input,
  Button,
  HStack
} from "@chakra-ui/react";

import { useState } from "react";

import {
  sendMessage
} from "../api/chatApi";

function ChatInput({
  messages,
  setMessages
}) {

  const [input, setInput] =
    useState("");

  const handleSend =
    async () => {

      if (!input.trim()) return;

      const userMessage = {
        role: "user",
        content: input
      };

      setMessages(
        (prev) => [
          ...prev,
          userMessage
        ]
      );

      try {

        const response =
          await sendMessage(input);

        setMessages(
          (prev) => [
            ...prev,
            {
              role: "assistant",
              content:
                response.answer
            }
          ]
        );

      } catch (error) {

        console.error(error);

        setMessages(
          (prev) => [
            ...prev,
            {
              role: "assistant",
              content:
                "Something went wrong. Please try again."
            }
          ]
        );
      }

      setInput("");
    };

  return (
    <Box p={4} >
      <HStack>
        <Input
          value={input}
          onChange={(e) =>
            setInput(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              input.trim()
            ) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask anything..."
        />

        <Button
          colorScheme="blue"
          onClick={handleSend}
        >
          Send
        </Button>
      </HStack>
    </Box>
  );
}

export default ChatInput;