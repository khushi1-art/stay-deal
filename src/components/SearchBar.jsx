import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="bg-white mx-10 -mt-10 p-5 rounded-xl shadow-lg">

      <div className="flex items-center border p-2 rounded">

        <Search className="mr-2 text-gray-400" />

        <input
          placeholder="Search city..."
          className="outline-none w-full"
        />
      </div>

    </div>
  );
}