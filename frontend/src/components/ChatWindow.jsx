import {
  Box,
  Flex,
} from "@chakra-ui/react";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";

function ChatWindow({
  messages,
  setMessages,
}) {
  return (
    <Flex
      flex={1}
      direction="column"
      h="100vh"
    >
      <Box
        flex={1}
        overflowY="auto"
        p={5}
      >
        {messages.map(
          (msg, index) => (
            <ChatMessage
              key={index}
              role={msg.role}
              text={msg.content}
            />
          )
        )}
      </Box>

      <ChatInput
        messages={messages}
        setMessages={setMessages}
      />
    </Flex>
  );
}

export default ChatWindow;