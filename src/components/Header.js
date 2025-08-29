import React, { useState } from "react";
import { Search } from "lucide-react";

export default function Header({ onSearch, onRandom }) {
  const [input, setInput] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onSearch(input);
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-6 py-6 flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4 flex items-center">
          <Search className="mr-2 text-orange-500" />
          Taylor&apos;s Kitchen Helper
        </h1>

        <form onSubmit={submit} className="flex w-full max-w-xl">
          <input
            aria-label="ingredient-input"
            className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Enter an ingredient (e.g., chicken, rice, tomato)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 rounded-r-lg"
          >
            Search
          </button>
        </form>

        <button
          onClick={onRandom}
          className="mt-3 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg"
        >
          Surprise Me!
        </button>
      </div>
    </header>
  );
}
