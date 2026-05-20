import React, { useState } from "react";
import { Search, Plus, X } from "lucide-react";
import { clients as initialClients } from "../data/mockData";

const avatarColors = [
  "bg-blue-100 text-blue-800","bg-violet-100 text-violet-800",
  "bg-emerald-100 text-emerald-800","bg-amber-100 text-amber-800",
  "bg-pink-100 text-pink-800","bg-teal-100 text-teal-800",
];

export default function Clients() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [clientList, setClientList] = useState(initialClients);
  const [form, setForm] = useState({ name:"", email:"", phone:"" });

  const filtered = clientList.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  function initials(name) { return name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(); }

  function handleAdd(e) {
    e.preventDefault();
    setClientList([{ id:clientList.length+1, ...form, orders:0, total:"0 Ar", since:"Aujourd'hui" }, ...clientList]);
    setShowModal(false);
    setForm({ name:"", email:"", phone:"" });
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
          <span className="text-[15px] font-medium">Base clients</span>
          <div className="flex gap-3 items-center">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
              <input type="text" placeholder="Nom ou email..." value={search} onChange={e=>setSearch(e.target.value)}
                className="pl-8 pr-3 py-2 text-[12px] border border-gray-200 rounded-lg bg-gray-50 focus:outline-none w-48"/>
            </div>
            <button onClick={()=>setShowModal(true)}
              className="flex items-center gap-1.5 bg-[#0c447c] text-white text-[12px] px-3.5 py-2 rounded-lg hover:bg-[#093360]">
              <Plus size={13}/> Nouveau client
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 p-5">
          {filtered.length===0 ? (
            <div className="col-span-3 text-center py-12 text-gray-400 text-[13px]">Aucun client trouvé</div>
          ) : filtered.map((client, i) => (
            <div key={client.id} className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-medium shrink-0 ${avatarColors[i%avatarColors.length]}`}>
                  {initials(client.name)}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium truncate">{client.name}</div>
                  <div className="text-[11px] text-gray-400 truncate">{client.email}</div>
                </div>
              </div>
              <div className="space-y-2 border-t border-gray-100 pt-3">
                {[["Téléphone",client.phone],["Commandes",client.orders],["Total dépensé",client.total],["Client depuis",client.since]].map(([l,v])=>(
                  <div key={l} className="flex justify-between text-[11px]">
                    <span className="text-gray-400">{l}</span>
                    <span className={`font-medium ${l==="Total dépensé"?"text-[#0c447c]":"text-gray-700"}`}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 py-3 border-t border-gray-100 text-[11px] text-gray-400">{filtered.length} client(s)</div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-100">
            <div className="flex justify-between items-center mb-5">
              <span className="text-[15px] font-medium">Nouveau client</span>
              <button onClick={()=>setShowModal(false)}><X size={18} className="text-gray-400"/></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              {[["name","Nom complet","text","ex: Ravo Andry"],["email","Email","email","email@exemple.com"],["phone","Téléphone","text","+261 34 00 000"]].map(([key,label,type,ph])=>(
                <div key={key}>
                  <label className="block text-[11px] text-gray-500 mb-1.5">{label}</label>
                  <input required type={type} placeholder={ph} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}
                    className="w-full px-3 py-2.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none"/>
                </div>
              ))}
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