export default function RecentSearches({ items = [], onSelect }) {
  if (!items.length) return null;
  return (
    <div className="mt-4 w-full">
      <h3 className="text-white/90 mb-2 font-medium">Recent Searches</h3>
      <div className="flex flex-wrap gap-2">
        {items.slice(0, 5).map((city) => (
          <button
            key={city}
            onClick={() => onSelect?.(city)}
            className="px-4 py-2 rounded-lg glass text-white/90 hover:text-white shadow border border-white/10"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
