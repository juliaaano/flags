function GlobeIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-accent mx-auto mb-4">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="#E8DEFF" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M3 8.5Q12 7 21 8.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M3 15.5Q12 17 21 15.5" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

interface CompletionProps {
  onReset: () => void;
}

export default function Completion({ onReset }: CompletionProps) {
  return (
    <div className="text-center py-8 flex flex-col items-center gap-4">
      <GlobeIcon />
      <h2 className="text-[28px] font-extrabold text-accent">You learned all the flags!</h2>
      <p className="text-text-muted">Amazing job! You conquered every country.</p>
      <button
        onClick={onReset}
        className="mt-4 bg-accent text-white py-4 px-10 rounded-[14px] font-extrabold text-lg border-none shadow-[0_4px_16px_rgba(124,77,255,0.3)] cursor-pointer transition-transform duration-100 hover:scale-105 font-sans"
      >
        Play Again
      </button>
    </div>
  );
}
