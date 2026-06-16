interface OptionButtonProps {
  name: string;
  index: number;
  state: 'default' | 'correct' | 'wrong';
  disabled: boolean;
  onClick: () => void;
}

export default function OptionButton({ name, index, state, disabled, onClick }: OptionButtonProps) {
  const base = 'w-full py-3 px-4 sm:py-4 sm:px-5 font-sans text-base sm:text-lg font-bold border-[2.5px] rounded-[14px] cursor-pointer transition-transform duration-100 flex items-center gap-2.5 sm:gap-3 text-left';

  const stateClasses = {
    default: 'bg-surface text-text border-accent-light hover:scale-[1.02] active:scale-[0.98]',
    correct: 'bg-correct-light text-correct-dark border-correct',
    wrong: 'bg-wrong-light border-wrong animate-shake',
  };

  const disabledClass = disabled ? 'cursor-default opacity-50 hover:scale-100 active:scale-100' : '';

  const badgeStyles = {
    default: 'bg-accent-light text-accent',
    correct: 'bg-correct text-white',
    wrong: 'bg-wrong text-white',
  };

  return (
    <button
      className={`${base} ${stateClasses[state]} ${disabledClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-extrabold shrink-0 ${badgeStyles[state]}`}>
        {state === 'correct' ? '✓' : index}
      </span>
      {name}
    </button>
  );
}
