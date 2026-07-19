import React from "react";
import { Facebook, Instagram, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="container mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo */}

          <div>

            <h1 className="text-3xl font-bold text-indigo-400">
              Sharda CampusCircle
            </h1>

            <p className="mt-4 text-gray-400">
              Borrow, Donate and Share campus essentials with Sharda
              university community.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Quick Links
            </h2>

            <ul className="space-y-3">

              <li>
                <a href="#" className="hover:text-indigo-400">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400">
                  Dashboard
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400">
                  List Item
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Follow Us
            </h2>

            <div className="flex gap-5">

              <Facebook className="hover:text-blue-500 cursor-pointer" />

              <Instagram className="hover:text-pink-500 cursor-pointer" />

              <Linkedin className="hover:text-blue-400 cursor-pointer" />

              <Github className="hover:text-gray-300 cursor-pointer" />

            </div>

          </div>

        </div>

        <hr className="my-8 border-gray-700"/>

        <p className="text-center text-gray-400">
          © 2026 Sharda CampusCircles. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;