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
    <div className="w-full flex-1 flex flex-col items-center gap-4 sm:gap-5">
      <div className="flex-1 w-full flex items-center justify-center py-2">
        <img
          src={`https://flagcdn.com/w640/${currentFlag.code}.png`}
          alt="Guess this flag"
          className="max-w-full max-h-[45vh] rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.12)]"
        />
      </div>
      <div className="w-full flex flex-col lg:grid lg:grid-cols-2 gap-2 sm:gap-3">
        {currentOptions.map((option, index) => (
          <OptionButton
            key={option.code}
            name={option.name}
            index={index + 1}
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
