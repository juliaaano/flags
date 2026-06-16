interface ResetDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetDialog({ onConfirm, onCancel }: ResetDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[300]">
      <div className="bg-white rounded-2xl p-8 text-center max-w-[320px] shadow-[0_8px_30px_rgba(0,0,0,0.15)]">
        <p className="text-lg font-bold mb-6 text-gray-800">
          Are you sure you want to reset all progress?
        </p>
        <button
          onClick={onConfirm}
          className="font-sans text-base font-bold py-3 px-6 border-none rounded-[10px] cursor-pointer mx-1.5 bg-wrong-border text-white"
        >
          Yes, Reset
        </button>
        <button
          onClick={onCancel}
          className="font-sans text-base font-bold py-3 px-6 border-none rounded-[10px] cursor-pointer mx-1.5 bg-sand text-gray-800"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
