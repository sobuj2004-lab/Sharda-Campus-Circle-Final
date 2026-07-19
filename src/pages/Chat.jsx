import React, { useState } from "react";
import { Send, Search } from "lucide-react";

const Chat = () => {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Alice",
      text: "Hi! Is the calculator available?",
      time: "10:20 AM",
      me: false,
    },
    {
      id: 2,
      sender: "You",
      text: "Yes, it is available.",
      time: "10:21 AM",
      me: true,
    },
    {
      id: 3,
      sender: "Alice",
      text: "Great! Can I borrow it tomorrow?",
      time: "10:22 AM",
      me: false,
    },
  ]);

  const sendMessage = () => {
    if (message.trim() === "") return;

    setMessages([
      ...messages,
      {
        id: Date.now(),
        sender: "You",
        text: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        me: true,
      },
    ]);

    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        <div className="grid md:grid-cols-3">

          {/* Left Side */}

          <div className="border-r">

            <div className="p-4 border-b">

              <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">

                <Search size={18} className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent outline-none ml-2 w-full"
                />

              </div>

            </div>

            <div className="p-4 hover:bg-gray-100 cursor-pointer">

              <div className="flex items-center">

                <img
                  src="https://i.pravatar.cc/50?img=5"
                  alt=""
                  className="rounded-full"
                />

                <div className="ml-3">

                  <h2 className="font-bold">
                    Alice Johnson
                  </h2>

                  <p className="text-sm text-gray-500">
                    Calculator Borrow Request
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="md:col-span-2 flex flex-col h-[700px]">

            <div className="bg-indigo-600 text-white p-4">

              <h2 className="text-xl font-bold">
                Alice Johnson
              </h2>

            </div>

            <div className="flex-1 overflow-y-auto p-5 bg-gray-50">

              {messages.map((msg) => (

                <div
                  key={msg.id}
                  className={`mb-4 flex ${
                    msg.me ? "justify-end" : "justify-start"
                  }`}
                >

                  <div
                    className={`max-w-sm px-4 py-3 rounded-xl ${
                      msg.me
                        ? "bg-indigo-600 text-white"
                        : "bg-white shadow"
                    }`}
                  >

                    <p>{msg.text}</p>

                    <p className="text-xs mt-2 opacity-70">
                      {msg.time}
                    </p>

                  </div>

                </div>

              ))}

            </div>

            <div className="border-t p-4">

              <div className="flex">

                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 border rounded-l-lg px-4 py-3 outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                />

                <button
                  onClick={sendMessage}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-r-lg"
                >

                  <Send />

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Chat;