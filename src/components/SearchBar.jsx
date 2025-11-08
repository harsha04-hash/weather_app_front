import { useState } from 'react';

export default function SearchBar({ onSearch, initial = '' }) {
  const [value, setValue] = useState(initial);

  function submit() {
    const v = value.trim();
    if (v) onSearch(v);
  }

  return (
    <div className="w-full flex items-center gap-2">
      <input
        type="text"
        placeholder="Search city..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        className="flex-1 px-4 py-3 rounded-xl bg-white/70 outline-none focus:ring-2 focus:ring-white/80 shadow"
      />
      <button
        onClick={submit}
        className="px-5 py-3 rounded-xl bg-white/80 hover:bg-white text-gray-800 font-medium shadow"
      >
        Search
      </button>
    </div>
  );
}
