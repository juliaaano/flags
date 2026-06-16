interface HeaderProps {
  conqueredCount: number;
  totalFlags: number;
  onShowMap: () => void;
  onShowSettings: () => void;
}

export default function Header({ conqueredCount, totalFlags, onShowMap, onShowSettings }: HeaderProps) {
  return (
    <div className="w-full flex justify-between items-center py-2 mb-3">
      <div className="text-sm font-bold text-gray-400">
        {conqueredCount} / {totalFlags}
      </div>
      <div>
        <button
          onClick={onShowMap}
          aria-label="Show map"
          className="bg-transparent border-none text-[22px] cursor-pointer px-2 py-1 rounded-lg transition-colors hover:bg-black/5"
        >
          🗺️
        </button>
        <button
          onClick={onShowSettings}
          aria-label="Settings"
          className="bg-transparent border-none text-[22px] cursor-pointer px-2 py-1 rounded-lg transition-colors hover:bg-black/5"
        >
          ⚙️
        </button>
      </div>
    </div>
  );
}
