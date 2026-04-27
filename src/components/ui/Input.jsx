export default function Input({ label, id, ...props }) {
  return (
    <div className="space-y-1">
      {label && <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>}
      <input
        id={id}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pica-blue focus:border-transparent outline-none"
        {...props}
      />
    </div>
  );
}