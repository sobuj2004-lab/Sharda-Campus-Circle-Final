import React from "react";
import { Users, Package, Repeat, Star } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: <Users size={40} className="text-indigo-600" />,
      number: "500+",
      title: "Students",
    },
    {
      icon: <Package size={40} className="text-green-600" />,
      number: "1200+",
      title: "Items Shared",
    },
    {
      icon: <Repeat size={40} className="text-orange-500" />,
      number: "950+",
      title: "Successful Borrow",
    },
    {
      icon: <Star size={40} className="text-yellow-500" />,
      number: "4.9/5",
      title: "User Rating",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Sharda Campus Community
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl shadow-md p-8 text-center hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>

              <h1 className="text-3xl font-bold">
                {item.number}
              </h1>

              <p className="text-gray-600 mt-2">
                {item.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;