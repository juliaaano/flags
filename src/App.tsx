import { useState, useEffect } from 'react';
import { TOTAL_FLAGS } from './data/countries';
import { useGameState } from './game/state';
import { decodeTopology, type DecodedFeature, type TopoJSON } from './map/topojson';
import Header from './components/Header';
import Quiz from './components/Quiz';
import Completion from './components/Completion';
import MapOverlay from './components/MapOverlay';
import Confetti from './components/Confetti';
import ResetDialog from './components/ResetDialog';

export default function App() {
  const { state, loadNextFlag, answerCorrect, reset } = useGameState();
  const [mapFeatures, setMapFeatures] = useState<DecodedFeature[]>([]);
  const [showMap, setShowMap] = useState(false);
  const [mapMode, setMapMode] = useState<'found' | 'browse'>('browse');
  const [mapTitle, setMapTitle] = useState('World Map');
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [justConqueredCode, setJustConqueredCode] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(r => r.json())
      .then((topo: TopoJSON) => setMapFeatures(decodeTopology(topo)))
      .catch(err => console.warn('Map load failed:', err));
  }, []);

  const conqueredSet = new Set(state.conquered);
  const isCompleted = state.currentFlag === null && state.conquered.length > 0;

  function handleCorrectAnswer() {
    const countryName = state.currentFlag!.name;
    const countryCode = state.currentFlag!.code;
    const { tierUnlocked } = answerCorrect();
    setConfettiTrigger(t => t + 1);

    let title = `${countryName} found!`;
    if (tierUnlocked) {
      title += ` — ${tierUnlocked} flags unlocked!`;
    }
    setMapTitle(title);
    setJustConqueredCode(countryCode);

    setTimeout(() => {
      setMapMode('found');
      setShowMap(true);
    }, 800);
  }

  function handleNextFlag() {
    setShowMap(false);
    setJustConqueredCode(null);
    loadNextFlag();
  }

  function handleBrowseMap() {
    setMapTitle('World Map');
    setJustConqueredCode(null);
    setMapMode('browse');
    setShowMap(true);
  }

  function handleCloseMap() {
    setShowMap(false);
  }

  function handleShowFullMapFromFound() {
    setMapTitle('World Map');
    setMapMode('browse');
  }

  function handleReset() {
    reset();
    setShowResetDialog(false);
    setShowMap(false);
    setJustConqueredCode(null);
  }

  return (
    <div className="min-h-screen bg-bg font-sans flex justify-center items-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[520px] lg:max-w-[560px] min-h-[calc(100vh-2rem)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-4rem)] flex flex-col items-center">
        <Header
          conqueredCount={state.conquered.length}
          totalFlags={TOTAL_FLAGS}
          onShowMap={handleBrowseMap}
          onShowSettings={() => setShowResetDialog(true)}
        />
        {isCompleted ? (
          <Completion onReset={handleReset} />
        ) : state.currentFlag ? (
          <Quiz
            key={state.currentFlag.code}
            currentFlag={state.currentFlag}
            currentOptions={state.currentOptions}
            onCorrect={handleCorrectAnswer}
          />
        ) : null}
      </div>

      {showMap && (
        <MapOverlay
          title={mapTitle}
          mode={mapMode}
          features={mapFeatures}
          conqueredSet={conqueredSet}
          justConqueredCode={justConqueredCode}
          onNextFlag={handleNextFlag}
          onShowFullMap={handleShowFullMapFromFound}
          onClose={handleCloseMap}
        />
      )}

      <Confetti trigger={confettiTrigger} />

      {showResetDialog && (
        <ResetDialog
          onConfirm={handleReset}
          onCancel={() => setShowResetDialog(false)}
        />
      )}
    </div>
  );
}
