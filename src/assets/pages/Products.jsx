import React, { useState } from "react";
import { Search, Plus, X, Package } from "lucide-react";
import { products as initialProducts } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";

const categories = ["Tous","Tech & Gadgets","Beauté","Cadeaux","Maison & Déco","Mode"];

export default function Products() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("Tous");
  const [showModal, setShowModal] = useState(false);
  const [items, setItems] = useState(initialProducts);
  const [form, setForm] = useState({ name:"", category:"Maison & Déco", price:"", stock:"" });

  const filtered = items.filter(p =>
    (catFilter==="Tous" || p.category===catFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleAdd(e) {
    e.preventDefault();
    const qty = parseInt(form.stock) || 0;
    const status = qty===0?"out":qty<5?"critical":qty<15?"low_stock":"active";
    setItems([{ id:items.length+1, ...form, stock:qty, status, sales:0 }, ...items]);
    setShowModal(false);
    setForm({ name:"", category:"Maison & Déco", price:"", stock:"" });
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
          <span className="text-[15px] font-medium">Catalogue produits</span>
          <div className="flex gap-3 items-center">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
              <input type="text" placeholder="Rechercher..." value={search} onChange={e=>setSearch(e.target.value)}
                className="pl-8 pr-3 py-2 text-[12px] border border-gray-200 rounded-lg bg-gray-50 focus:outline-none w-52"/>
            </div>
            <button onClick={()=>setShowModal(true)}
              className="flex items-center gap-1.5 bg-[#0c447c] text-white text-[12px] px-3.5 py-2 rounded-lg hover:bg-[#093360]">
              <Plus size={13}/> Ajouter un produit
            </button>
          </div>
        </div>

        <div className="flex gap-1 px-5 pt-3 border-b border-gray-100">
          {categories.map(c=>(
            <button key={c} onClick={()=>setCatFilter(c)}
              className={`px-3 py-2 text-[11px] font-medium rounded-t border-b-2 transition-colors
                ${catFilter===c?"border-[#0c447c] text-[#0c447c]":"border-transparent text-gray-400 hover:text-gray-600"}`}>
              {c}
            </button>
          ))}
        </div>

        <table className="w-full text-[12px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {["Produit","Catégorie","Prix","Stock","Ventes","Statut"].map(h=>(
                <th key={h} className="text-left px-4 py-3 text-[10px] text-gray-400 font-medium uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 ? (
              <tr><td colSpan={6} className="text-center py-12 text-gray-400">Aucun produit</td></tr>
            ) : filtered.map(p=>(
              <tr key={p.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/40">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center"><Package size={14} className="text-gray-400"/></div>
                    <span className="font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-gray-500">{p.category}</td>
                <td className="px-4 py-3.5 font-medium">{p.price}</td>
                <td className="px-4 py-3.5">
                  <span className={p.stock===0?"text-gray-400":p.stock<5?"text-red-600 font-medium":p.stock<15?"text-amber-600 font-medium":"text-gray-700"}>
                    {p.stock} unités
                  </span>
                </td>
                <td className="px-4 py-3.5 text-gray-600">{p.sales}</td>
                <td className="px-4 py-3.5"><StatusBadge status={p.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-3 border-t border-gray-100 text-[11px] text-gray-400">{filtered.length} produit(s)</div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-100">
            <div className="flex justify-between items-center mb-5">
              <span className="text-[15px] font-medium">Nouveau produit</span>
              <button onClick={()=>setShowModal(false)}><X size={18} className="text-gray-400"/></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-[11px] text-gray-500 mb-1.5">Nom</label>
                <input required type="text" placeholder="ex: Vase céramique" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                  className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none"/>
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-1.5">Catégorie</label>
                <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}
                  className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg bg-white focus:outline-none">
                  {categories.filter(c=>c!=="Tous").map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-gray-500 mb-1.5">Prix</label>
                  <input required type="text" placeholder="45 000 Ar" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}
                    className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none"/>
                </div>
                <div>
                  <label className="block text-[11px] text-gray-500 mb-1.5">Stock</label>
                  <input required type="number" placeholder="0" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}
                    className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none"/>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setShowModal(false)} className="flex-1 py-2.5 text-[12px] border border-gray-200 rounded-lg hover:bg-gray-50">Annuler</button>
                <button type="submit" className="flex-1 py-2.5 text-[12px] bg-[#0c447c] text-white rounded-lg hover:bg-[#093360]">Ajouter</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}