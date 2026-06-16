import type { DecodedFeature } from '../map/topojson';
import WorldMap from './WorldMap';
import RegionalMap from './RegionalMap';

function GlobeIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5Q12 7 21 8.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M3 15.5Q12 17 21 15.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

interface MapOverlayProps {
  title: string;
  mode: 'found' | 'browse';
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  justConqueredCode: string | null;
  onNextFlag: () => void;
  onShowFullMap: () => void;
  onClose: () => void;
}

export default function MapOverlay({
  title, mode, features, conqueredSet, justConqueredCode, onNextFlag, onShowFullMap, onClose,
}: MapOverlayProps) {
  return (
    <div className="fixed inset-0 bg-bg flex flex-col items-center p-4 sm:p-6 lg:p-8 z-[100]">
      {mode === 'found' && justConqueredCode ? (
        <>
          <div className="text-center mb-4">
            <h2 className="text-2xl sm:text-[28px] lg:text-[32px] font-extrabold text-accent">{title}</h2>
            <p className="text-sm text-text-muted mt-1">{conqueredSet.size} / 195</p>
          </div>
          <div className="w-full max-w-[560px] max-h-[60vh] flex items-center justify-center overflow-hidden">
            <RegionalMap
              features={features}
              conqueredSet={conqueredSet}
              foundCode={justConqueredCode}
            />
          </div>
          <div className="flex gap-3 sm:gap-4 w-full max-w-[440px] mt-4">
            <button
              onClick={onShowFullMap}
              className="flex-1 bg-surface text-accent py-4 rounded-[14px] font-extrabold text-base sm:text-lg border-[2.5px] border-accent-light cursor-pointer flex items-center justify-center gap-2 font-sans"
            >
              <GlobeIcon size={20} />
              Full Map
            </button>
            <button
              onClick={onNextFlag}
              className="flex-[1.5] bg-accent text-white py-4 rounded-[14px] font-extrabold text-base sm:text-lg border-none shadow-[0_4px_16px_rgba(124,77,255,0.3)] cursor-pointer font-sans"
            >
              Next Flag →
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="w-full max-w-[900px] flex justify-between items-center mb-3">
            <h2 className="text-xl font-extrabold text-text">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Close map"
              className="bg-surface text-accent text-lg font-bold px-4 py-1.5 rounded-full border-[2.5px] border-accent-light cursor-pointer transition-colors hover:bg-accent-light font-sans"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 w-full max-w-[900px] flex justify-center items-center overflow-hidden">
            <WorldMap
              features={features}
              conqueredSet={conqueredSet}
              justConqueredCode={null}
            />
          </div>
        </>
      )}
    </div>
  );
}
