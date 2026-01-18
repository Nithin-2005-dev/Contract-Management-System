type Props = {
  message: string
  type?: "error" | "success"
  onClose?: () => void
}

export default function AlertBanner({
  message,
  type = "error",
  onClose
}: Props) {
  return (
    <div
      className={`border rounded-md px-4 py-3 text-sm flex justify-between items-start ${
        type === "error"
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-green-200 bg-green-50 text-green-700"
      }`}
    >
      <span>{message}</span>

      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-xs underline"
        >
          Dismiss
        </button>
      )}
    </div>
  )
}
