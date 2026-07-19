import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="container mx-auto px-4 mt-6 mb-8">
      <div className="max-w-3xl mx-auto mt-6 border-2 border-indigo-500 rounded-2xl shadow-xl bg-white">
        <input
          type="text"
          placeholder="🔍 Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-6 py-3 rounded-2xl focus:outline-none"
        />
      </div>
    </div>
  );
};

export default SearchBar;