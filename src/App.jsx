import React, { useState } from "react";
import { Menu, Bell, ChevronRight } from "lucide-react";
import Sidebar from "./assets/components/Sidebar";
import Dashboard from "./assets/pages/Dashboard";
import Orders from "./assets/pages/Orders";
import Products from "./assets/pages/Products";
import Clients from "./assets/pages/Clients";
import Revenue from "./assets/pages/Revenue";
import Settings from "./assets/pages/Settings";

const pageTitles = {
  dashboard: "Tableau de bord",
  orders: "Commandes",
  products: "Produits",
  clients: "Clients",
  revenue: "Revenus",
  reports: "Rapports",
  settings: "Paramètres",
};

const pageComponents = {
  dashboard: Dashboard,
  orders: Orders,
  products: Products,
  clients: Clients,
  revenue: Revenue,
  reports: () => <div className="p-6 text-gray-400 text-[13px]">Module Rapports — bientôt disponible</div>,
  settings: Settings,
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const PageComponent = pageComponents[page] || Dashboard;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">

      <Sidebar activePage={page} onNavigate={setPage} collapsed={collapsed} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        <header className="bg-white border-b border-gray-100 px-5 py-3.5 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
              <Menu size={16} />
            </button>
            <div className="flex items-center gap-1.5 text-[12px] text-gray-400">
              <span>VendoPro</span>
              <ChevronRight size={12} />
              <span className="text-gray-700 font-medium">{pageTitles[page]}</span>
            </div>

          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">Avril 2026</span>
            <button className="relative p-2 rounded-lg hover:bg-gray-100">
              <Bell size={15} className="text-gray-400" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-7 h-7 rounded-full bg-[#0c447c] flex items-center justify-center text-white text-[10px] font-medium">AM</div>
          </div>

        </header>
        
        <main className="flex-1 overflow-y-auto">
          <PageComponent />
        </main>
      </div>
    </div>
  );
}