import React, { useState } from "react";
import "./chat.css";

function ChatPage() {

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);

  const sendMessage = () => {
    if (message.trim() === "") return;

    const newMessage = {
      text: message,
      time: new Date().toLocaleTimeString()
    };

    setMessages([...messages, newMessage]);
    setMessage("");
    setTyping(false);
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);
    setTyping(true);
  };

  const addEmoji = () => {
    setMessage(message + "😊");
  };

  return (
    <div className="chat-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h3>Study Groups</h3>

        <div className="group">Java Group</div>
        <div className="group">React Group</div>
        <div className="group">DSA Group</div>

        <h4>Online Users</h4>
        <ul>
          <li>Rahul 🟢</li>
          <li>Nikhil 🟢</li>
          <li>Priya 🟢</li>
        </ul>
      </div>

      {/* Chat Area */}
      <div className="chat-area">

        <div className="chat-header">
          <h3>Study Group Chat</h3>
        </div>

        <div className="messages">

          {messages.map((msg, index) => (
            <div key={index} className="message">
              <p>{msg.text}</p>
              <span>{msg.time}</span>
            </div>
          ))}

          {typing && <div className="typing">Typing...</div>}

        </div>

        {/* Input Area */}
        <div className="chat-input">

          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={handleTyping}
          />

          <button onClick={addEmoji}>😊</button>

          <input type="file" />

          <button onClick={sendMessage}>Send</button>

        </div>

      </div>

    </div>
  );
}

export default ChatPage;