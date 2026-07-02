interface ErrorMessageProps {
  message?: string;
}

export function ErrorMessage({ message = 'Something went wrong.' }: ErrorMessageProps) {
  return (
    <div className="rounded-md bg-red-50 border border-red-200 p-16 text-red-700">
      <p className="font-medium">Error</p>
      <p className="text-sm mt-4">{message}</p>
    </div>
  );
}