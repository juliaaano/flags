interface ResetDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetDialog({ onConfirm, onCancel }: ResetDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[300]">
      <div className="bg-surface rounded-[20px] p-8 text-center max-w-[320px] shadow-[0_8px_30px_rgba(124,77,255,0.15)]">
        <p className="text-lg font-bold mb-6 text-text">
          Are you sure you want to reset all progress?
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="font-sans text-base font-bold py-3 px-6 border-none rounded-[14px] cursor-pointer bg-accent-light text-text"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="font-sans text-base font-bold py-3 px-6 border-none rounded-[14px] cursor-pointer bg-wrong text-white"
          >
            Yes, Reset
          </button>
        </div>
      </div>
    </div>
  );
}
