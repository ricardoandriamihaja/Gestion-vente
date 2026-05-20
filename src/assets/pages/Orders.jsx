import React, { useState } from "react";
import { Search, Plus, X } from "lucide-react";
import { orders } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";

const allOrders = [
  ...orders,
  { id: "#00334", client: "Aina Rabe", product: "Coffret Prestige", amount: "89 000 Ar", status: "paid", date: "23 Avr" },
  { id: "#00333", client: "Zo Rakoto", product: "Bougie parfumée", amount: "18 000 Ar", status: "shipped", date: "22 Avr" },
];
const statuses = ["Tous","paid","shipped","pending","cancelled"];
const statusLabels = { paid:"Payé", shipped:"Expédié", pending:"En attente", cancelled:"Annulé" };

export default function Orders() {
  const [filter, setFilter] = useState("Tous");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ client:"", product:"", amount:"", status:"pending" });
  const [localOrders, setLocalOrders] = useState(allOrders);

  const filtered = localOrders.filter((o) => {
    const matchStatus = filter === "Tous" || o.status === filter;
    const matchSearch = o.client.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  function handleAdd(e) {
    e.preventDefault();
    setLocalOrders([{ id:`#${Math.floor(Math.random()*90000+10000)}`, ...form, date:"Aujourd'hui" }, ...localOrders]);
    setShowModal(false);
    setForm({ client:"", product:"", amount:"", status:"pending" });
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
          <span className="text-[15px] font-medium">Toutes les commandes</span>
          <div className="flex gap-3 items-center">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Rechercher..." value={search} onChange={e=>setSearch(e.target.value)}
                className="pl-8 pr-3 py-2 text-[12px] border border-gray-200 rounded-lg bg-gray-50 focus:outline-none w-48" />
            </div>
            <button onClick={()=>setShowModal(true)}
              className="flex items-center gap-1.5 bg-[#0c447c] text-white text-[12px] px-3.5 py-2 rounded-lg hover:bg-[#093360]">
              <Plus size={13}/> Nouvelle commande
            </button>
          </div>
        </div>

        <div className="flex gap-1 px-5 pt-3 border-b border-gray-100">
          {statuses.map(s => (
            <button key={s} onClick={()=>setFilter(s)}
              className={`px-3 py-2 text-[11px] font-medium rounded-t border-b-2 transition-colors
                ${filter===s?"border-[#0c447c] text-[#0c447c]":"border-transparent text-gray-400 hover:text-gray-600"}`}>
              {s==="Tous"?"Tous":statusLabels[s]}
            </button>
          ))}
        </div>

        <table className="w-full text-[12px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {["N° commande","Client","Produit","Montant","Date","Statut","Actions"].map(h=>(
                <th key={h} className="text-left px-4 py-3 text-[10px] text-gray-400 font-medium uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 ? (
              <tr><td colSpan={7} className="text-center py-12 text-gray-400">Aucune commande</td></tr>
            ) : filtered.map(o=>(
              <tr key={o.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                <td className="px-4 py-3.5 text-gray-400 font-mono text-[11px]">{o.id}</td>
                <td className="px-4 py-3.5 font-medium">{o.client}</td>
                <td className="px-4 py-3.5 text-gray-600">{o.product}</td>
                <td className="px-4 py-3.5 font-medium">{o.amount}</td>
                <td className="px-4 py-3.5 text-gray-400">{o.date}</td>
                <td className="px-4 py-3.5"><StatusBadge status={o.status}/></td>
                <td className="px-4 py-3.5"><button className="text-[11px] text-[#0c447c] hover:underline">Voir</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-3 border-t border-gray-100 text-[11px] text-gray-400">{filtered.length} commande(s)</div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-100">
            <div className="flex justify-between items-center mb-5">
              <span className="text-[15px] font-medium">Nouvelle commande</span>
              <button onClick={()=>setShowModal(false)}><X size={18} className="text-gray-400"/></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              {[["client","Client","Nom du client"],["product","Produit","Nom du produit"],["amount","Montant","ex: 45 000 Ar"]].map(([key,label,ph])=>(
                <div key={key}>
                  <label className="block text-[11px] text-gray-500 mb-1.5">{label}</label>
                  <input required type="text" placeholder={ph} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}
                    className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none"/>
                </div>
              ))}
              <div>
                <label className="block text-[11px] text-gray-500 mb-1.5">Statut</label>
                <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}
                  className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg bg-white focus:outline-none">
                  <option value="pending">En attente</option>
                  <option value="paid">Payé</option>
                  <option value="shipped">Expédié</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setShowModal(false)} className="flex-1 py-2.5 text-[12px] border border-gray-200 rounded-lg hover:bg-gray-50">Annuler</button>
                <button type="submit" className="flex-1 py-2.5 text-[12px] bg-[#0c447c] text-white rounded-lg hover:bg-[#093360]">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}