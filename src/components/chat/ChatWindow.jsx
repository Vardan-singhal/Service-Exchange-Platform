import React, { useEffect, useRef, useState } from 'react';
import { FiSend, FiPaperclip, FiSmile, FiPhone, FiVideo } from 'react-icons/fi';
import { Button, Input, Card, Avatar, Loading } from '../common';
import { useChatStore } from '../../utils/store';
import { formatTimeAgo } from '../../utils/helpers';

// Enhanced Chat components (ChatList + ChatWindow)
// - Replaces lucide-react with react-icons
// - Auto-scroll, enter-to-send (Shift+Enter for newline), typing indicator, read receipts
// - Attachment placeholder, emoji button placeholder, responsive layout
// - Preserves your store API: setMessages, addMessage, setConversations

const MessageList = ({ messages, currentUserId }) => {
  return (
    <div className="space-y-4 p-4">
      {messages.map((msg) => {
        const isOwn = msg.userId === currentUserId;
        return (
          <div key={msg.id} className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}>
            {!isOwn && <Avatar size="sm" name={msg.userName} src={msg.userAvatar} />}
            <div className={`flex-1 max-w-xl ${isOwn ? 'text-right' : ''}`}>
              <div
                className={`inline-block px-4 py-2.5 rounded-lg ${
                  isOwn
                    ? 'bg-primary-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-900 rounded-bl-none'
                }`}
              >
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mb-2 space-y-2">
                    {msg.attachments.map((a, i) => (
                      <div key={i} className="text-xs bg-white/60 px-2 py-1 rounded">
                        {a.name}
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-sm break-words whitespace-pre-wrap">{msg.text}</p>
              </div>

              <p className="text-xs text-gray-500 mt-1">
                <span>{formatTimeAgo(msg.timestamp)}</span>
                {isOwn && <span className="ml-1">{msg.read ? ' ✓✓' : ' ✓'}</span>}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ChatInput = ({ onSend, onTyping, disabled }) => {
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState([]);

  const fileRef = useRef(null);

  const handleFiles = (files) => {
    const list = Array.from(files).map((f) => ({ name: f.name, size: f.size }));
    setAttachments((prev) => [...prev, ...list]);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!message.trim() && attachments.length === 0) return;
    onSend(message.trim(), attachments);
    setMessage('');
    setAttachments([]);
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border-t bg-white">
      <div className="flex gap-2 items-end">
        <input
          ref={fileRef}
          type="file"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => fileRef.current?.click()}
          disabled={disabled}
        >
          <FiPaperclip className="w-5 h-5" />
        </Button>

        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              onTyping();
            }}
            placeholder="Type a message — press Enter to send, Shift+Enter for newline"
            className="w-full rounded-md border px-3 py-2 resize-none h-12 focus:outline-none focus:ring-2 focus:ring-primary-300"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            disabled={disabled}
          />

          {attachments.length > 0 && (
            <div className="mt-2 flex gap-2 flex-wrap">
              {attachments.map((a, i) => (
                <div key={i} className="text-xs bg-gray-100 rounded px-2 py-1">
                  {a.name}
                </div>
              ))}
            </div>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            /* TODO: open emoji picker */
          }}
          disabled={disabled}
        >
          <FiSmile className="w-5 h-5" />
        </Button>

        <Button type="submit" variant="primary" size="sm" disabled={disabled}>
          <FiSend className="w-5 h-5" />
        </Button>
      </div>
    </form>
  );
};

export const ChatWindow = ({ conversationId, recipientName, recipientAvatar }) => {
  const { messages, setMessages, addMessage } = useChatStore();
  const [loading, setLoading] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const containerRef = useRef(null);

  const currentUserId = 'user123'; // keep mock - replace with real from auth

  useEffect(() => {
    setLoading(true);
    // simulate fetching messages
    const timer = setTimeout(() => {
      setMessages([
        {
          id: '1',
          userId: 'user123',
          userName: 'You',
          userAvatar: null,
          text: 'Hi! Are you available this weekend?',
          timestamp: new Date(Date.now() - 600000),
          read: true,
        },
        {
          id: '2',
          userId: 'user456',
          userName: recipientName,
          userAvatar: recipientAvatar,
          text: "Yes! I'm available Saturday and Sunday. What do you need?",
          timestamp: new Date(Date.now() - 300000),
          read: true,
        },
        {
          id: '3',
          userId: 'user123',
          userName: 'You',
          userAvatar: null,
          text: 'Great! I need help with painting my apartment. Can you come by at 10 AM on Saturday?',
          timestamp: new Date(Date.now() - 120000),
          read: true,
        },
      ]);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [conversationId, recipientName, recipientAvatar, setMessages]);

  useEffect(() => {
    // scroll to bottom when messages change
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (text, attachments = []) => {
    const newMessage = {
      id: Date.now().toString(),
      userId: currentUserId,
      userName: 'You',
      userAvatar: null,
      text,
      attachments,
      timestamp: new Date(),
      read: false,
    };
    addMessage(newMessage);

    // fake response after delay
    setTimeout(() => {
      const response = {
        id: (Date.now() + 1).toString(),
        userId: 'user456',
        userName: recipientName,
        userAvatar: recipientAvatar,
        text: 'Sounds perfect! See you Saturday at 10 AM.',
        timestamp: new Date(),
        read: false,
      };
      addMessage(response);
    }, 900);
  };

  const handleTyping = () => {
    // emit typing event to server (placeholder)
    console.log('typing...');
  };

  return (
    <div className="flex flex-col h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-white border-b p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Avatar size="md" name={recipientName} src={recipientAvatar} />
          <div>
            <h2 className="font-semibold truncate max-w-xs">{recipientName}</h2>
            <p className="text-xs text-gray-600">Active 2m ago</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            <FiPhone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm">
            <FiVideo className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      {loading ? (
        <div className="flex-1">
          <Loading />
        </div>
      ) : (
        <div ref={containerRef} className="flex-1 overflow-y-auto bg-gray-50">
          <MessageList messages={messages} currentUserId={currentUserId} />
          {typingUsers.length > 0 && (
            <div className="p-4">
              <p className="text-xs text-gray-600">
                {typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...
              </p>
            </div>
          )}
        </div>
      )}

      {/* Input */}
      <ChatInput onSend={handleSendMessage} onTyping={handleTyping} disabled={loading} />
    </div>
  );
};

export const ChatList = () => {
  const { conversations, setConversations } = useChatStore();
  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(() => {
    setConversations([
      {
        id: '1',
        recipientId: 'user456',
        recipientName: 'Sarah Johnson',
        recipientAvatar: null,
        lastMessage: 'Sounds perfect! See you Saturday at 10 AM.',
        lastMessageTime: new Date(Date.now() - 120000),
        unreadCount: 0,
      },
      {
        id: '2',
        recipientId: 'user789',
        recipientName: 'Alex Chen',
        recipientAvatar: null,
        lastMessage: 'Can you send me your portfolio?',
        lastMessageTime: new Date(Date.now() - 3600000),
        unreadCount: 2,
      },
      {
        id: '3',
        recipientId: 'user321',
        recipientName: 'Maria Garcia',
        recipientAvatar: null,
        lastMessage: 'Thanks for the help yesterday!',
        lastMessageTime: new Date(Date.now() - 86400000),
        unreadCount: 0,
      },
    ]);
  }, [setConversations]);

  if (selectedChat) return <ChatWindow {...selectedChat} />;

  return (
    <div className="h-screen flex flex-col bg-white pb-20">
      <div className="bg-white border-b p-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold">Messages</h1>
        <Input placeholder="Search conversations..." className="mt-4 py-2" />
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <Card
            key={conversation.id}
            className="p-4 border-0 border-b rounded-none cursor-pointer hover:bg-gray-50 transition"
            onClick={() => setSelectedChat(conversation)}
          >
            <div className="flex items-center gap-3">
              <Avatar
                size="md"
                name={conversation.recipientName}
                src={conversation.recipientAvatar}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold truncate">
                    {conversation.recipientName}
                  </h3>
                  <span className="text-xs text-gray-600">
                    {formatTimeAgo(conversation.lastMessageTime)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-1">
                  {conversation.lastMessage}
                </p>
              </div>
              {conversation.unreadCount > 0 && (
                <div className="bg-primary-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  {conversation.unreadCount}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
