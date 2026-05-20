export const statusMap = {
  paid:      { label: "Payé",       cls: "bg-green-100 text-green-800" },
  shipped:   { label: "Expédié",    cls: "bg-blue-100 text-blue-800" },
  pending:   { label: "En attente", cls: "bg-amber-100 text-amber-800" },
  cancelled: { label: "Annulé",     cls: "bg-red-100 text-red-800" },
  active:    { label: "Actif",      cls: "bg-green-100 text-green-800" },
  low_stock: { label: "Stock bas",  cls: "bg-amber-100 text-amber-800" },
  critical:  { label: "Critique",   cls: "bg-red-100 text-red-800" },
  out:       { label: "Épuisé",     cls: "bg-gray-100 text-gray-600" },
};

export default function StatusBadge({ status }) {
  const s = statusMap[status] || { label: status, cls: "bg-gray-100 text-gray-600" };
  return (
    <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full ${s.cls}`}>
      {s.label}
    </span>
  );
}