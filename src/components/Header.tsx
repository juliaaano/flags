interface HeaderProps {
  conqueredCount: number;
  totalFlags: number;
  onShowMap: () => void;
  onShowSettings: () => void;
}

function GlobeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5Q12 7 21 8.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M3 15.5Q12 17 21 15.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

function GearIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

export default function Header({ conqueredCount, totalFlags, onShowMap, onShowSettings }: HeaderProps) {
  const progressPct = totalFlags > 0 ? (conqueredCount / totalFlags) * 100 : 0;

  return (
    <div className="w-full mb-2">
      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-1.5 sm:gap-2">
          <button
            onClick={onShowMap}
            aria-label="Show map"
            className="w-8 h-8 sm:w-9 sm:h-9 bg-accent-light text-accent rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-accent-soft border-none"
          >
            <GlobeIcon size={18} />
          </button>
          <button
            onClick={onShowSettings}
            aria-label="Settings"
            className="w-8 h-8 sm:w-9 sm:h-9 bg-accent-light text-accent rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-accent-soft border-none"
          >
            <GearIcon size={18} />
          </button>
        </div>
        <div className="bg-accent-light text-accent text-xs sm:text-sm font-extrabold px-3 py-1 rounded-2xl">
          {conqueredCount} / {totalFlags}
        </div>
      </div>
      <div className="w-full bg-accent-light rounded-lg h-1.5 sm:h-2 overflow-hidden">
        <div
          className="h-full rounded-lg bg-gradient-to-r from-accent to-accent-soft transition-[width] duration-600 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}
