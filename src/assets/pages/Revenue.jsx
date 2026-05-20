import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";

const monthly = [
  { month:"Jan", ventes:2800000, depenses:1200000 },
  { month:"Fév", ventes:3200000, depenses:1400000 },
  { month:"Mar", ventes:2600000, depenses:1100000 },
  { month:"Avr", ventes:4820000, depenses:1800000 },
];

const byCategory = [
  { name:"Tech & Gadgets", value:40 },
  { name:"Maison & Déco",  value:25 },
  { name:"Beauté",         value:20 },
  { name:"Mode",           value:10 },
  { name:"Cadeaux",        value:5  },
];

const COLORS = ["#0c447c","#378ADD","#85B7EB","#B5D4F4","#E6F1FB"];
const fmt = (v) => (v/1000000).toFixed(1)+"M";

export default function Revenue() {
  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:"Revenu total (2026)", value:"13,4M Ar", sub:"↑ +18% vs 2025" },
          { label:"Bénéfice net",        value:"7,8M Ar",  sub:"Marge de 58%" },
          { label:"Panier moyen",        value:"38 900 Ar",sub:"Par commande" },
        ].map(k=>(
          <div key={k.label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="text-[11px] text-gray-400 mb-2">{k.label}</div>
            <div className="text-2xl font-medium mb-1">{k.value}</div>
            <div className="text-[11px] text-emerald-600">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-[13px] font-medium mb-4">Ventes vs Dépenses</div>
          <div style={{height:220}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
                <XAxis dataKey="month" tick={{fontSize:11,fill:"#9ca3af"}} axisLine={false} tickLine={false}/>
                <YAxis tickFormatter={fmt} tick={{fontSize:11,fill:"#9ca3af"}} axisLine={false} tickLine={false}/>
                <Tooltip formatter={v=>[fmt(v)+" Ar"]} contentStyle={{fontSize:11,borderRadius:8,border:"1px solid #e5e7eb"}}/>
                <Bar dataKey="ventes" fill="#0c447c" radius={[4,4,0,0]} name="Ventes"/>
                <Bar dataKey="depenses" fill="#bfdbfe" radius={[4,4,0,0]} name="Dépenses"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1.5 text-[11px] text-gray-500"><span className="w-3 h-3 rounded-sm bg-[#0c447c] inline-block"/>Ventes</span>
            <span className="flex items-center gap-1.5 text-[11px] text-gray-500"><span className="w-3 h-3 rounded-sm bg-blue-200 inline-block"/>Dépenses</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="text-[13px] font-medium mb-4">Par catégorie</div>
          <div style={{height:160}}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                  {byCategory.map((_,i)=><Cell key={i} fill={COLORS[i]}/>)}
                </Pie>
                <Tooltip formatter={v=>[`${v}%`]} contentStyle={{fontSize:11,borderRadius:8}}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {byCategory.map((c,i)=>(
              <div key={c.name} className="flex justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{background:COLORS[i]}}/>
                  <span className="text-gray-600">{c.name}</span>
                </div>
                <span className="font-medium">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}