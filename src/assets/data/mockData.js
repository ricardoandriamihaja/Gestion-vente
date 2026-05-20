export const kpis = [
  { label: "Chiffre d'affaires", value: "4 820 000 Ar", delta: "+12%", up: true, color: "bg-blue-400" },
  { label: "Commandes", value: "347", delta: "+8%", up: true, color: "bg-emerald-400" },
  { label: "Stock total", value: "1 243", delta: "-5%", up: false, color: "bg-amber-400" },
  { label: "Nouveaux clients", value: "89", delta: "+22%", up: true, color: "bg-violet-400" },
];

export const orders = [
  { id: "#00341", client: "Ravo Andry", product: "Vase céramique", amount: "45 000 Ar", status: "paid", date: "30 Avr" },
  { id: "#00340", client: "Dera Hery", product: "Montre Pro", amount: "280 000 Ar", status: "shipped", date: "29 Avr" },
  { id: "#00339", client: "Mialy Soa", product: "Parfum Orient", amount: "120 000 Ar", status: "pending", date: "28 Avr" },
  { id: "#00338", client: "Lanto Rina", product: "Coffret Luxe", amount: "89 000 Ar", status: "paid", date: "27 Avr" },
  { id: "#00337", client: "Fanja Tsiry", product: "Lampe Bois", amount: "62 000 Ar", status: "cancelled", date: "26 Avr" },
  { id: "#00336", client: "Zo Rakoto", product: "Vase céramique", amount: "45 000 Ar", status: "paid", date: "25 Avr" },
  { id: "#00335", client: "Aina Rabe", product: "Montre Pro", amount: "280 000 Ar", status: "shipped", date: "24 Avr" },
];

export const stockItems = [
  { name: "Vase céramique noir", category: "Maison & Déco", qty: 4, max: 30, level: "critical" },
  { name: "Montre connectée Pro", category: "Tech & Gadgets", qty: 11, max: 50, level: "low" },
  { name: "Parfum Fleur d'Orient", category: "Beauté", qty: 8, max: 40, level: "low" },
  { name: "Lampe bois naturel", category: "Maison & Déco", qty: 34, max: 50, level: "ok" },
  { name: "Coffret Prestige", category: "Cadeaux", qty: 22, max: 60, level: "ok" },
  { name: "Bracelet cuir", category: "Mode", qty: 2, max: 25, level: "critical" },
];

export const salesData = [
  { month: "Jan", sales: 2800000, prev: 2400000 },
  { month: "Fév", sales: 3200000, prev: 2900000 },
  { month: "Mar", sales: 2600000, prev: 3100000 },
  { month: "Avr", sales: 4820000, prev: 4300000 },
  { month: "Mai", sales: 0, prev: 3800000 },
  { month: "Jun", sales: 0, prev: 3500000 },
  { month: "Jul", sales: 0, prev: 4100000 },
  { month: "Aoû", sales: 0, prev: 3900000 },
];

export const topProducts = [
  { rank: 1, name: "Montre connectée Pro", sales: 84, revenue: "23,5M Ar" },
  { rank: 2, name: "Parfum Fleur Orient", sales: 61, revenue: "7,3M Ar" },
  { rank: 3, name: "Coffret Prestige", sales: 52, revenue: "4,6M Ar" },
  { rank: 4, name: "Lampe bois naturel", sales: 44, revenue: "2,7M Ar" },
  { rank: 5, name: "Vase céramique noir", sales: 38, revenue: "1,7M Ar" },
];

export const topClients = [
  { rank: 1, name: "Ravo Andry", orders: 12, total: "680 000 Ar" },
  { rank: 2, name: "Mialy Soa", orders: 9, total: "540 000 Ar" },
  { rank: 3, name: "Dera Hery", orders: 7, total: "420 000 Ar" },
  { rank: 4, name: "Lanto Rina", orders: 6, total: "310 000 Ar" },
  { rank: 5, name: "Fanja Tsiry", orders: 5, total: "240 000 Ar" },
];

export const products = [
  { id: 1, name: "Montre connectée Pro", category: "Tech & Gadgets", price: "280 000 Ar", stock: 11, status: "active", sales: 84 },
  { id: 2, name: "Parfum Fleur d'Orient", category: "Beauté", price: "120 000 Ar", stock: 8, status: "active", sales: 61 },
  { id: 3, name: "Coffret Prestige", category: "Cadeaux", price: "89 000 Ar", stock: 22, status: "active", sales: 52 },
  { id: 4, name: "Lampe bois naturel", category: "Maison & Déco", price: "62 000 Ar", stock: 34, status: "active", sales: 44 },
  { id: 5, name: "Vase céramique noir", category: "Maison & Déco", price: "45 000 Ar", stock: 4, status: "low_stock", sales: 38 },
  { id: 6, name: "Bracelet cuir brun", category: "Mode", price: "35 000 Ar", stock: 2, status: "critical", sales: 29 },
  { id: 7, name: "Bougie parfumée", category: "Maison & Déco", price: "18 000 Ar", stock: 60, status: "active", sales: 77 },
  { id: 8, name: "Sac en raphia", category: "Mode", price: "55 000 Ar", stock: 0, status: "out", sales: 21 },
];

export const clients = [
  { id: 1, name: "Ravo Andry", email: "ravo@email.mg", phone: "+261 34 12 345", orders: 12, total: "680 000 Ar", since: "Jan 2025" },
  { id: 2, name: "Mialy Soa", email: "mialy@email.mg", phone: "+261 33 23 456", orders: 9, total: "540 000 Ar", since: "Fév 2025" },
  { id: 3, name: "Dera Hery", email: "dera@email.mg", phone: "+261 32 34 567", orders: 7, total: "420 000 Ar", since: "Mar 2025" },
  { id: 4, name: "Lanto Rina", email: "lanto@email.mg", phone: "+261 34 45 678", orders: 6, total: "310 000 Ar", since: "Jan 2025" },
  { id: 5, name: "Fanja Tsiry", email: "fanja@email.mg", phone: "+261 33 56 789", orders: 5, total: "240 000 Ar", since: "Avr 2025" },
  { id: 6, name: "Zo Rakoto", email: "zo@email.mg", phone: "+261 32 67 890", orders: 4, total: "195 000 Ar", since: "Mai 2025" },
];