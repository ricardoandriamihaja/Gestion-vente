import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { kpis, orders, stockItems, salesData, topProducts, topClients } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";

function KpiCard({ label, value, delta, up, color }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-1 h-full ${color}`} />
      <div className="text-[11px] text-gray-400 mb-2">{label}</div>
      <div className="text-xl font-medium mb-1.5 pr-3">{value}</div>
      <div className={`flex items-center gap-1 text-[11px] ${up ? "text-green-700" : "text-red-600"}`}>
        {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
        {delta} ce mois
      </div>
    </div>
  );
}

const stockLevelColor = { critical: "bg-red-400", low: "bg-amber-400", ok: "bg-green-400" };
const stockLevelText  = { critical: "text-red-600", low: "text-amber-600", ok: "text-green-700" };

export default function Dashboard() {
  return (
    <div className="p-6 space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
      </div>

      {/* Commandes + Stock */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="flex justify-between items-center px-5 py-3.5 border-b border-gray-100">
            <span className="text-[13px] font-medium">Commandes récentes</span>
            <button className="text-[11px] text-gray-400">Voir tout →</button>
          </div>
          <table className="w-full text-[12px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["N°","Client","Produit","Montant","Date","Statut"].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-[10px] text-gray-400 font-medium uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-4 py-3 text-gray-400">{o.id}</td>
                  <td className="px-4 py-3 font-medium">{o.client}</td>
                  <td className="px-4 py-3 text-gray-600">{o.product}</td>
                  <td className="px-4 py-3 font-medium">{o.amount}</td>
                  <td className="px-4 py-3 text-gray-400">{o.date}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="flex justify-between items-center px-4 py-3.5 border-b border-gray-100">
            <span className="text-[13px] font-medium">Stock critique</span>
            <button className="text-[11px] text-gray-400">Gérer →</button>
          </div>
          {stockItems.map((s) => {
            const pct = Math.round((s.qty / s.max) * 100);
            return (
              <div key={s.name} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 last:border-0">
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-medium truncate">{s.name}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">{s.category}</div>
                  <div className="mt-1.5 h-1 bg-gray-100 rounded-full">
                    <div className={`h-1 rounded-full ${stockLevelColor[s.level]}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className={`text-[12px] font-medium shrink-0 ${stockLevelText[s.level]}`}>{s.qty}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Graphique */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center px-5 py-3.5 border-b border-gray-100">
          <span className="text-[13px] font-medium">Ventes mensuelles 2026</span>
          <div className="flex gap-4 text-[10px] text-gray-400">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#0c447c] inline-block"/>Ce mois</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-blue-200 inline-block"/>Réalisé</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-gray-200 inline-block"/>Prévision</span>
          </div>
        </div>
        <div className="px-4 py-4" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => v ? (v/1000000).toFixed(1)+"M" : ""} tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => v ? [(v/1000000).toFixed(2)+"M Ar"] : ["—"]} contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e5e7eb" }} />
              <Bar dataKey="prev" fill="#bfdbfe" radius={[3,3,0,0]} />
              <Bar dataKey="sales" fill="#0c447c" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top produits & clients */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { title: "Top produits", cols: ["#","Produit","Ventes","Revenu"], rows: topProducts.map(p=>[p.rank,p.name,p.sales,p.revenue]) },
          { title: "Meilleurs clients", cols: ["#","Client","Commandes","Total"], rows: topClients.map(c=>[c.rank,c.name,c.orders,c.total]) },
        ].map((panel) => (
          <div key={panel.title} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 text-[13px] font-medium">{panel.title}</div>
            <table className="w-full text-[12px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {panel.cols.map(c => <th key={c} className="text-left px-4 py-2.5 text-[10px] text-gray-400 font-medium uppercase tracking-wide">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {panel.rows.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 ${j===row.length-1?"font-medium":""}`}>
                        {j === 0 ? <span className="w-5 h-5 rounded-full bg-gray-100 inline-flex items-center justify-center text-[10px] font-medium">{cell}</span> : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}