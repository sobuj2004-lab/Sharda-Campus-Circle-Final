import React, { useState } from "react";
import {
  Bell,
  CheckCircle,
  Clock,
  Package,
  Trash2,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Borrow Request Approved",
      message: "Alice approved your request for TI-84 Calculator.",
      time: "5 min ago",
      type: "success",
    },
    {
      id: 2,
      title: "Item Return Reminder",
      message: "Return Lab Coat before 25 July.",
      time: "2 hours ago",
      type: "warning",
    },
    {
      id: 3,
      title: "New Message",
      message: "Bob sent you a new message.",
      time: "Yesterday",
      type: "message",
    },
    {
      id: 4,
      title: "New Item Added",
      message: "Organic Chemistry Book is now available.",
      time: "2 days ago",
      type: "item",
    },
  ]);

  const deleteNotification = (id) => {
    setNotifications(
      notifications.filter((item) => item.id !== id)
    );
  };

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="text-green-600" size={28} />;
      case "warning":
        return <Clock className="text-yellow-500" size={28} />;
      case "item":
        return <Package className="text-blue-600" size={28} />;
      default:
        return <Bell className="text-indigo-600" size={28} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white shadow-lg rounded-xl p-8">

          <div className="flex justify-between items-center mb-8">

            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Bell className="text-indigo-600" />
              Notifications
            </h1>

            <span className="bg-indigo-600 text-white px-4 py-2 rounded-full">
              {notifications.length}
            </span>

          </div>

          <div className="space-y-5">

            {notifications.map((item) => (

              <div
                key={item.id}
                className="bg-gray-50 rounded-xl shadow p-5 flex justify-between items-start hover:shadow-lg transition"
              >

                <div className="flex gap-4">

                  {getIcon(item.type)}

                  <div>

                    <h2 className="font-bold text-lg">
                      {item.title}
                    </h2>

                    <p className="text-gray-600 mt-1">
                      {item.message}
                    </p>

                    <p className="text-sm text-gray-400 mt-2">
                      {item.time}
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => deleteNotification(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 />
                </button>

              </div>

            ))}

            {notifications.length === 0 && (
              <div className="text-center py-20">

                <Bell
                  size={80}
                  className="mx-auto text-gray-400"
                />

                <h2 className="text-2xl font-bold mt-5">
                  No Notifications
                </h2>

                <p className="text-gray-500 mt-2">
                  You're all caught up!
                </p>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Notifications;