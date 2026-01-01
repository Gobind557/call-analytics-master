/**
 * Overwrite Confirmation Modal Component.
 *
 * Shows previous values and asks user if they want to overwrite them.
 */

interface OverwriteModalProps {
  onClose: () => void;
  onConfirm: () => void;
  previousValues: Array<{ label: string; value: number | string }>;
  chartType: "call_duration" | "sad_path";
}

const OverwriteModal = ({
  onClose,
  onConfirm,
  previousValues,
}: OverwriteModalProps) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-10 w-full max-w-lg shadow-2xl border-2 border-white/30 transform transition-all hover:scale-105 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-center mb-6">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-3xl font-bold mb-3 text-white drop-shadow-lg">
              Previous Values Found
            </h3>
            <p className="text-white/90 mb-8 text-base font-medium">
              You have previously saved values for this chart. Do you want to
              overwrite them?
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 max-h-64 overflow-y-auto border-2 border-white/20 shadow-xl custom-scrollbar">
            <p className="text-sm font-bold text-white mb-5 uppercase tracking-wider flex items-center gap-2">
              <span className="text-lg">📋</span> Previous Values:
            </p>
            <div className="space-y-3">
              {previousValues.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center text-sm bg-white/10 rounded-xl px-5 py-3 border-2 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all"
                >
                  <span className="text-white font-bold">
                    {item.label}:
                  </span>
                  <span className="text-white font-extrabold text-lg text-blue-300">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onConfirm}
              className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95"
            >
              ✅ Yes, Overwrite
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-6 py-4 bg-white/20 border-2 border-white/30 text-white rounded-xl hover:bg-white/30 transition-all font-bold shadow-lg backdrop-blur-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverwriteModal;
