import { useState } from 'react';
import type { Country } from '../data/countries';
import OptionButton from './OptionButton';

interface QuizProps {
  currentFlag: Country;
  currentOptions: Country[];
  onCorrect: () => void;
}

export default function Quiz({ currentFlag, currentOptions, onCorrect }: QuizProps) {
  const [wrongAnswers, setWrongAnswers] = useState<Set<string>>(new Set());
  const [answered, setAnswered] = useState(false);

  function handleAnswer(option: Country) {
    if (answered || wrongAnswers.has(option.code)) return;

    if (option.code === currentFlag.code) {
      setAnswered(true);
      onCorrect();
    } else {
      setWrongAnswers(prev => new Set(prev).add(option.code));
    }
  }

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="w-full aspect-[4/3] max-h-[40vh] flex justify-center items-center bg-sand rounded-2xl overflow-hidden p-4">
        <img
          src={`https://flagcdn.com/w640/${currentFlag.code}.png`}
          alt="Guess this flag"
          className="max-w-full max-h-full block rounded-sm shadow-[0_2px_12px_rgba(0,0,0,0.15)]"
        />
      </div>
      <div className="w-full flex flex-col gap-3">
        {currentOptions.map(option => (
          <OptionButton
            key={option.code}
            name={option.name}
            state={
              answered && option.code === currentFlag.code ? 'correct' :
              wrongAnswers.has(option.code) ? 'wrong' : 'default'
            }
            disabled={answered || wrongAnswers.has(option.code)}
            onClick={() => handleAnswer(option)}
          />
        ))}
      </div>
    </div>
  );
}
