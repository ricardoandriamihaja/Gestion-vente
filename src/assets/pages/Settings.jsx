import React, { useState } from "react";

export default function Settings() {
  const [form, setForm] = useState({
    company:"VendoPro", email:"admin@vendopro.mg",
    phone:"+261 20 22 333", address:"Antananarivo, Madagascar",
    currency:"Ar", lang:"fr",
    notifEmail:true, notifSms:false, notifStock:true,
  });

  return (
    <div className="p-6 max-w-2xl space-y-5">
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 text-[13px] font-medium">Informations de l'entreprise</div>
        <div className="p-5 space-y-4">
          {[["company","Entreprise"],["email","Email","email"],["phone","Téléphone"],["address","Adresse"]].map(([key,label,type])=>(
            <div key={key} className="grid grid-cols-3 gap-4 items-center">
              <label className="text-[12px] text-gray-500">{label}</label>
              <div className="col-span-2">
                <input type={type||"text"} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}
                  className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-lg focus:outline-none focus:border-[#0c447c]"/>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 text-[13px] font-medium">Préférences</div>
        <div className="p-5 space-y-4">
          {[["currency","Devise",[["Ar","Ariary (Ar)"],["EUR","Euro (€)"],["USD","Dollar ($)"]]],
            ["lang","Langue",[["fr","Français"],["mg","Malagasy"],["en","English"]]]].map(([key,label,opts])=>(
            <div key={key} className="grid grid-cols-3 gap-4 items-center">
              <label className="text-[12px] text-gray-500">{label}</label>
              <div className="col-span-2">
                <select value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}
                  className="w-full px-3 py-2 text-[12px] border border-gray-200 rounded-lg bg-white focus:outline-none">
                  {opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 text-[13px] font-medium">Notifications</div>
        <div className="p-5 space-y-4">
          {[["notifEmail","Notifications par email","Alertes de commandes"],
            ["notifSms","Notifications SMS","Alertes urgentes"],
            ["notifStock","Alertes stock critique","Prévenu quand le stock est bas"]].map(([key,label,desc])=>(
            <div key={key} className="flex justify-between items-center">
              <div>
                <div className="text-[12px] font-medium">{label}</div>
                <div className="text-[11px] text-gray-400">{desc}</div>
              </div>
              <button onClick={()=>setForm({...form,[key]:!form[key]})}
                className={`w-10 h-5 rounded-full transition-colors relative ${form[key]?"bg-[#0c447c]":"bg-gray-200"}`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${form[key]?"left-5.5":"left-0.5"}`}/>
              </button>
            </div>
          ))}
        </div>
      </div>

      <button className="bg-[#0c447c] text-white text-[12px] px-5 py-2.5 rounded-lg hover:bg-[#093360] transition-colors">
        Enregistrer les modifications
      </button>
    </div>
  );
}