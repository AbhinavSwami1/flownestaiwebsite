import { useState } from 'react';
import styles from '../styles/ChatBubble.module.css';
import { FaComments, FaTimes } from 'react-icons/fa';

const botReplies = [
  "Sure! I can help with that.",
  "Let me connect you to our AI engine...",
  "That's a great question!",
  "Please wait while I gather more info.",
  "We're here to help — always!"
];

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I’m FlownestAI. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    const botMsg = {
      sender: 'bot',
      text: botReplies[Math.floor(Math.random() * botReplies.length)]
    };

    setMessages(prev => [...prev, userMsg]);
    setTimeout(() => {
      setMessages(prev => [...prev, botMsg]);
    }, 1000);

    setInput('');
  };

  return (
    <>
      <div className={styles.chatButton} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaComments />}
      </div>

      {isOpen && (
        <div className={styles.chatBox}>
          <h4>🤖 Flownest Assistant</h4>
          <div className={styles.messages}>
            {messages.map((msg, i) => (
              <p key={i} className={styles[msg.sender]}>
                <strong>{msg.sender === 'user' ? 'You' : 'AI'}:</strong> {msg.text}
              </p>
            ))}
          </div>
          <div className={styles.inputRow}>
            <input
              className={styles.inputRowInput}
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              className={styles.inputRowButton}
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}