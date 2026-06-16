interface OptionButtonProps {
  name: string;
  state: 'default' | 'correct' | 'wrong';
  disabled: boolean;
  onClick: () => void;
}

export default function OptionButton({ name, state, disabled, onClick }: OptionButtonProps) {
  const base = 'w-full py-3.5 px-[18px] sm:py-[18px] sm:px-6 font-sans text-lg sm:text-xl font-bold border-[3px] rounded-[14px] cursor-pointer transition-transform duration-100';

  const stateClasses = {
    default: 'bg-white text-gray-800 border-sand hover:bg-[#f5f0e6] hover:scale-[1.02] active:scale-[0.98]',
    correct: 'bg-correct text-correct-text border-correct-border',
    wrong: 'bg-wrong border-wrong-border animate-shake',
  };

  const disabledClass = disabled ? 'cursor-default opacity-50' : '';

  return (
    <button
      className={`${base} ${stateClasses[state]} ${disabledClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      {name}
    </button>
  );
}
