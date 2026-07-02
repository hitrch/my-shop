export function LoadingSpinner() {
  return (
    <div className="flex justify-center py-32">
      <div className="w-40 h-40 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );
}