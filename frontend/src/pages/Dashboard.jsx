import {
  Flex,
  IconButton,
} from "@chakra-ui/react";

import { FiMenu } from "react-icons/fi";

import {
  useState,
  useEffect,
} from "react";

import axios from "axios";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";

function Dashboard() {
  const [messages, setMessages] =
    useState([]);

  const [chatHistory, setChatHistory] =
    useState([]);

  const [sidebarOpen, setSidebarOpen] =
    useState(true);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/chats"
      );

      setChatHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Flex h="100vh" position="relative">
      <IconButton
        icon={<FiMenu />}
        aria-label="Toggle Sidebar"
        position="fixed"
        top="10px"
        left="10px"
        zIndex="2000"
        size="sm"
        onClick={() =>
          setSidebarOpen(
            !sidebarOpen
          )
        }
      />

      <Sidebar
        chatHistory={chatHistory}
        sidebarOpen={sidebarOpen}
      />

      <Flex flex="1">
        <ChatWindow
          messages={messages}
          setMessages={setMessages}
        />
      </Flex>
    </Flex>
  );
}

export default Dashboard;