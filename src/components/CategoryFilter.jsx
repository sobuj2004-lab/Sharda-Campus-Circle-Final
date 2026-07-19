import React from "react";

const categories = [
  "All",
  "Electronics",
  "Textbooks",
  "Lab Equipment",
  "Apparel",
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="container mx-auto px-4 mt-8  mb-8">
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-full font-medium transition ${
              selectedCategory === category
                ? "bg-indigo-600 text-white"
                : "bg-indigo-300 hover:bg-indigo-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;