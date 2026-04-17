import { useState, useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import type { Message, CreateMessagePayload } from './types';
import messagesAPI from './api';
import './Chat.css';

/**
 * Chat component that displays messages and allows sending new messages.
 * Polls for new messages every 3 seconds and auto-scrolls to the bottom.
 */
const Chat = () => {
  // State for storing messages
  const [messages, setMessages] = useState<Message[]>([]);
  // Loading state for initial fetch
  const [loading, setLoading] = useState(true);
  // Error state for API failures
  const [error, setError] = useState<string | null>(null);
  // Input for message text
  const [inputMessage, setInputMessage] = useState('');
  // Input for author name
  const [author, setAuthor] = useState('');
  // Sending state to disable form during submission
  const [sending, setSending] = useState(false);
  // Ref for auto-scrolling to bottom
  const messagesEndRef = useRef<HTMLDivElement>(null);
  // Ref for polling interval
  const pollIntervalRef = useRef<number | null>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch messages from API
  const fetchMessages = async () => {
    try {
      setError(null);
      const newMessages = await messagesAPI.getMessages();
      setMessages(newMessages);
      setLoading(false);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load messages';
      setError(errorMessage);
      setLoading(false);
    }
  };

  // Initial fetch on mount
  useEffect(() => {
    window.setTimeout(() => {
      void fetchMessages();
    }, 0);
  }, []);

  // Poll for new messages every 3 seconds
  useEffect(() => {
    pollIntervalRef.current = setInterval(() => {
      fetchMessages();
    }, 3000);

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, []);

  // Send message handler
  const handleSendMessage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!inputMessage.trim() || !author.trim()) {
      setError('Please provide both a name and a message');
      return;
    }

    setSending(true);
    setError(null);

    try {
      const payload: CreateMessagePayload = {
        message: inputMessage.trim(),
        author: author.trim(),
      };

      await messagesAPI.createMessage(payload);
      setInputMessage('');
      
      // Fetch messages immediately after sending
      await fetchMessages();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
    } finally {
      setSending(false);
    }
  };

  // Format timestamp for display
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {loading && messages.length === 0 && (
          <div className="empty-state">
            <p>Loading messages...</p>
          </div>
        )}

        {error && messages.length === 0 && (
          <div className="error-state">
            <p>⚠️ {error}</p>
            <button onClick={fetchMessages} className="retry-button">
              Retry
            </button>
          </div>
        )}

        {messages.length === 0 && !loading && !error && (
          <div className="empty-state">
            <p>No messages yet. Be the first to say hello!</p>
          </div>
        )}

        {messages.map((msg) => {
          const isOwnMessage =
            author.trim().length > 0 &&
            msg.author.trim().toLowerCase() === author.trim().toLowerCase();

          return (
            <div key={msg._id} className={`message-bubble ${isOwnMessage ? 'own' : ''}`}>
              <div className="message-card">
                <div className="message-header">
                  <span className="message-author">{msg.author}</span>
                </div>
                <div className="message-content">{msg.message}</div>
                <span className="message-time">
                  {formatDate(msg.createdAt)} {formatTime(msg.createdAt)}
                </span>
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {error && messages.length > 0 && (
        <div className="error-banner">
          <p>⚠️ {error}</p>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="chat-input-form">
        <div className="input-group author-group">
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name"
            className="input-field author-input"
            disabled={sending}
            maxLength={100}
          />
        </div>
        <div className="input-group message-group">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Message"
            className="input-field message-input"
            disabled={sending}
            maxLength={1000}
          />
        </div>
        <button
          type="submit"
          className="send-button"
          disabled={sending || !inputMessage.trim() || !author.trim()}
        >
          {sending ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default Chat;
