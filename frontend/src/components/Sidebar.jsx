import {
  Box,
  VStack,
  Button,
  Text,
  Divider,
} from "@chakra-ui/react";

import { Link } from "react-router-dom";

function Sidebar({
  chatHistory = [],
  sidebarOpen,
}) {
  return (
    <Box
      position="fixed"
      left={sidebarOpen ? "0" : "-280px"}
      top="0"
      w="280px"
      h="100vh"
      bg="#171717"
      color="white"
      p={4}
      pt="60px"
      transition="left 0.3s ease"
      zIndex="1500"
      display="flex"
      flexDirection="column"
    >
      <Button
        colorScheme="blue"
        mb={4}
      >
        + New Chat
      </Button>

      <Divider mb={4} />

      <Text
        fontWeight="bold"
        mb={2}
      >
        Documents
      </Text>

      <VStack
        align="stretch"
        gap={2}
        mb={5}
      >
        <Button
          as={Link}
          to="/upload"
          variant="ghost"
          justifyContent="flex-start"
        >
          📄 Upload Document
        </Button>

        <Button
          as={Link}
          to="/documents"
          variant="ghost"
          justifyContent="flex-start"
        >
          📚 My Documents
        </Button>
      </VStack>

      <Divider mb={4} />

      <Text
        fontWeight="bold"
        mb={2}
      >
        Recent Chats
      </Text>

      <VStack
        align="stretch"
        gap={2}
        flex={1}
        overflowY="auto"
      >
        {chatHistory.length > 0 ? (
          chatHistory.map((chat) => (
            <Button
              key={chat.id}
              variant="ghost"
              justifyContent="flex-start"
              color="white"
            >
              💬 {chat.title}
            </Button>
          ))
        ) : (
          <Text
            fontSize="sm"
            color="gray.400"
          >
            No chats yet
          </Text>
        )}
      </VStack>

      <Divider my={4} />

      <Button colorScheme="red">
        Logout
      </Button>
    </Box>
  );
}

export default Sidebar;