import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
      <Search className="w-4 h-4 text-gray-500" />
      <input
        type="text"
        placeholder="Search products..."
        className="ml-2 bg-transparent outline-none text-sm"
      />
    </div>
  );
}
