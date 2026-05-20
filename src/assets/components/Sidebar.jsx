import React from "react";
import {LayoutDashboard, ShoppingCart, Package, Users,DollarSign, BarChart3, Settings} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard, section: "principal" },
  { id: "orders",    label: "Commandes",       icon: ShoppingCart,    section: "principal" },
  { id: "products",  label: "Produits",        icon: Package,         section: "principal" },
  { id: "clients",   label: "Clients",         icon: Users,           section: "principal" },
  { id: "revenue",   label: "Revenus",         icon: DollarSign,      section: "finance" },
  { id: "reports",   label: "Rapports",        icon: BarChart3,       section: "finance" },
  { id: "settings",  label: "Paramètres",      icon: Settings,        section: "systeme" },
];

const sections = [
  { key: "principal", label: "Principal" },
  { key: "finance",   label: "Finance" },
  { key: "systeme",   label: "Système" },
];

export default function Sidebar({ activePage, onNavigate, collapsed }) {
  return (
    <aside className={`bg-[#0c447c] flex flex-col h-full transition-all duration-300 ${collapsed ? "w-16" : "w-52"}`}>
      <div className="px-4 py-5 border-b border-white/10">
        {!collapsed ? (
          <>
            <div className="text-white text-lg font-bold leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>VendoPro</div>
            <div className="text-blue-300 text-[10px] mt-1">Gestion des ventes</div>
          </>
        ) : (
          <div className="text-white text-base font-bold text-center" style={{ fontFamily: "'Playfair Display', serif" }}>V</div>
        )}
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {sections.map((section) => (
          <div key={section.key} className="mb-1">
            {!collapsed && (
              <div className="text-[9px] text-blue-300 font-medium tracking-widest uppercase px-4 pt-4 pb-1">
                {section.label}
              </div>
            )}
            {navItems.filter((i) => i.section === section.key).map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  title={collapsed ? item.label : ""}
                  className={`w-full flex items-center gap-2.5 py-2.5 text-[12px] border-l-2 hover:bg-white/10 hover:text-white transition-all
                    ${collapsed ? "justify-center px-0" : "px-4"}
                    ${active ? "bg-white/10 text-white border-blue-300" : "text-white/60 border-transparent"}`}
                >
                  <Icon size={14} className="shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className={`border-t border-white/10 p-3 flex items-center gap-2.5 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-7 h-7 rounded-full bg-blue-400 flex items-center justify-center text-white text-[10px] font-medium shrink-0">AM</div>
        {!collapsed && (
          <div>
            <div className="text-white text-[11px] font-medium">Admin Marchand</div>
            <div className="text-blue-300 text-[10px]">Gérant</div>
          </div>
        )}
      </div>
    </aside>
  );
}