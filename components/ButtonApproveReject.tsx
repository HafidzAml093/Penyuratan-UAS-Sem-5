// components/ButtonApproveReject.tsx
interface ButtonApproveRejectProps {
  id?: string;
  onApprove: (id?: string) => void; // handler sekarang terima id sebagai argumen
  onReject: (id?: string) => void;
}

export default function ButtonApproveReject({
  id,
  onApprove,
  onReject,
}: ButtonApproveRejectProps) {
  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={() => onApprove(id)}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
      >
        Terima
      </button>
      <button
        onClick={() => onReject(id)}
        className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
      >
        Tolak
      </button>
    </div>
  );
}
