import React from "react";
import ChatWindow from "../chat/ChatWindow"; // existing
import { ChatProvider } from "../contexts/ChatContext";

export default function ChatPage() {
  return (
    <ChatProvider>
      <div className="h-screen">
        <ChatWindow />
      </div>
    </ChatProvider>
  );
}