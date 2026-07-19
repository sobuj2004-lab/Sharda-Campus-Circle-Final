import React from "react";
import {
  Star,
  MapPin,
  Calendar,
  User,
  Package,
  Heart,
  Flag,
} from "lucide-react";

const ItemDetails = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left */}

          <div>

            <img
              src="https://placehold.co/700x500"
              alt="Item"
              className="rounded-xl w-full"
            />

          </div>

          {/* Right */}

          <div>

            <h1 className="text-4xl font-bold">
              TI-84 Plus Calculator
            </h1>

            <h1 className="text-4xl font-bold">
              Whitener pen
            </h1>

            <div className="flex items-center gap-2 mt-4">

              <Star className="text-yellow-500 fill-yellow-500"/>

              <span className="font-semibold">
                4.9
              </span>

              <span className="text-gray-500">
                (256 Reviews)
              </span>

            </div>

            <p className="mt-6 text-gray-600">

              Scientific calculator suitable for
              Engineering, Mathematics and Physics
              students.

            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-3">

                <Package className="text-indigo-600"/>

                <span>
                  Category : Electronics
                </span>

              </div>

              <div className="flex items-center gap-3">

                <User className="text-indigo-600"/>

                <span>
                  Owner : Sobuj Kumar Roy
                </span>

              </div>

              <div className="flex items-center gap-3">

                <MapPin className="text-indigo-600"/>

                <span>
                  Greater Noida Campus
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Calendar className="text-indigo-600"/>

                <span>
                  Available Today
                </span>

              </div>

            </div>

            <div className="flex gap-4 mt-10">

              <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700">

                Borrow Now

              </button>

              <button className="border border-red-500 text-red-500 px-8 py-3 rounded-lg hover:bg-red-50">

                <Heart className="inline mr-2"/>

                Wishlist

              </button>

            </div>

            <button className="mt-6 flex items-center gap-2 text-red-600">

              <Flag/>

              Report Item

            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ItemDetails;