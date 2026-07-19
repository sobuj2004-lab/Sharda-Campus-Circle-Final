import React, { useState } from "react";
import Hero from "./Hero";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import Stats from "./Stats";
import ItemCard from "./ItemCard";

const Home = ({ items, onBorrow, onWaitlist }) => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = items.filter((item) => {
    const keyword = search.toLowerCase();

    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword) ||
      item.condition.toLowerCase().includes(keyword) ||
      item.owner.toLowerCase().includes(keyword);

    const matchCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Search Bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Category Filter */}
      <div className="my-5">
        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      {/* Statistics */}
      <Stats />

      {/* Available Items */}
      <div
        id="available-items"
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-10"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Available Essentials
        </h1>

        {filteredItems.length === 0 ? (
          <div className="text-center py-10">
            <h2 className="text-2xl font-semibold text-gray-500">
              No Items Found
            </h2>

            <p className="text-gray-400 mt-2">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onBorrow={onBorrow}
                onWaitlist={onWaitlist}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;