import {
  Box,
  Flex,
} from "@chakra-ui/react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ChatMessage({
  role,
  text,
}) {
  const isUser = role === "user";

  return (
    <Flex
      justify={
        isUser
          ? "flex-start"
          : "flex-end"
      }
      mb={4}
    >
      <Box
        maxW="80%"
        px={4}
        py={3}
        borderRadius="lg"
        bg={
          isUser
            ? "blue.500"
            : "white"
        }
        color={
          isUser
            ? "white"
            : "black"
        }
        boxShadow="md"
        overflowX="auto"
      >
        {isUser ? (
          text
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <Box
                  as="h1"
                  fontSize="2xl"
                  fontWeight="bold"
                  mb={3}
                >
                  {children}
                </Box>
              ),

              h2: ({ children }) => (
                <Box
                  as="h2"
                  fontSize="xl"
                  fontWeight="bold"
                  mb={2}
                >
                  {children}
                </Box>
              ),

              p: ({ children }) => (
                <Box mb={2}>
                  {children}
                </Box>
              ),

              ul: ({ children }) => (
                <Box
                  as="ul"
                  pl={5}
                  mb={2}
                >
                  {children}
                </Box>
              ),

              li: ({ children }) => (
                <Box as="li">
                  {children}
                </Box>
              ),

              table: ({ children }) => (
                <Box
                  as="table"
                  width="100%"
                  border="1px solid"
                  borderColor="gray.300"
                  mt={3}
                  mb={3}
                >
                  {children}
                </Box>
              ),

              thead: ({ children }) => (
                <Box
                  as="thead"
                  bg="gray.100"
                >
                  {children}
                </Box>
              ),

              th: ({ children }) => (
                <Box
                  as="th"
                  border="1px solid"
                  borderColor="gray.300"
                  p={2}
                  textAlign="left"
                >
                  {children}
                </Box>
              ),

              td: ({ children }) => (
                <Box
                  as="td"
                  border="1px solid"
                  borderColor="gray.300"
                  p={2}
                >
                  {children}
                </Box>
              ),

              code: ({ children }) => (
                <Box
                  as="code"
                  bg="gray.100"
                  px={1}
                  borderRadius="md"
                >
                  {children}
                </Box>
              ),
            }}
          >
            {text}
          </ReactMarkdown>
        )}
      </Box>
    </Flex>
  );
}

export default ChatMessage;