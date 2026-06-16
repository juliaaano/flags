import type { DecodedFeature } from '../map/topojson';
import WorldMap from './WorldMap';

interface MapOverlayProps {
  title: string;
  mode: 'found' | 'browse';
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  justConqueredCode: string | null;
  onNextFlag: () => void;
  onClose: () => void;
}

export default function MapOverlay({
  title, mode, features, conqueredSet, justConqueredCode, onNextFlag, onClose,
}: MapOverlayProps) {
  return (
    <div className="fixed inset-0 bg-cream flex flex-col items-center p-4 z-[100]">
      <div className="w-full max-w-[900px] flex justify-between items-center mb-3">
        <h2 className="text-xl font-extrabold text-gray-800">{title}</h2>
        {mode === 'browse' && (
          <button
            onClick={onClose}
            aria-label="Close map"
            className="bg-transparent border-none text-[28px] cursor-pointer px-3 py-1 rounded-lg text-gray-500 transition-colors hover:bg-black/5"
          >
            ✕
          </button>
        )}
      </div>
      <div className="flex-1 w-full max-w-[900px] flex justify-center items-center overflow-hidden">
        <WorldMap
          features={features}
          conqueredSet={conqueredSet}
          justConqueredCode={justConqueredCode}
        />
      </div>
      {mode === 'found' && (
        <button
          onClick={onNextFlag}
          className="mt-4 py-4 px-12 font-sans text-lg sm:text-[22px] font-extrabold bg-primary text-white border-none rounded-[14px] cursor-pointer transition-all duration-100 hover:bg-primary-dark hover:scale-105"
        >
          Next Flag
        </button>
      )}
    </div>
  );
}
