import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { ShoppingCart, Package, TrendingUp, Star, Eye, Plus, Filter, Globe } from "lucide-react";

const products = [
  { id: "MT-X32", name: "Behringer X32", category: "Digital Mixer", price: "€1,499", stock: 847, orders: 284, rating: 4.8, brand: "Behringer", image: "🎛️", status: "Active" },
  { id: "MT-M32", name: "MIDAS M32", category: "Live Console", price: "€4,999", stock: 142, orders: 67, rating: 4.9, brand: "MIDAS", image: "🎚️", status: "Active" },
  { id: "MT-VL3X", name: "TC Helicon VoiceLive 3", category: "Vocal Processor", price: "€499", stock: 1204, orders: 412, rating: 4.7, brand: "TC Helicon", image: "🎤", status: "Active" },
  { id: "MT-MILAN15", name: "Turbosound Milan M15", category: "PA Speaker", price: "€849", stock: 623, orders: 198, rating: 4.6, brand: "Turbosound", image: "🔊", status: "Active" },
  { id: "MT-BG250", name: "TC Electronic BG250", category: "Bass Amp", price: "€349", stock: 384, orders: 156, rating: 4.5, brand: "TC Electronic", image: "🎸", status: "Active" },
  { id: "MT-KT-DN370", name: "Klark Teknik KT-DN370", category: "31-Band EQ", price: "€149", stock: 2841, orders: 721, rating: 4.4, brand: "Klark Teknik", image: "🎼", status: "Active" },
  { id: "MT-UB1204", name: "Behringer UB1204", category: "Analog Mixer", price: "€89", stock: 4821, orders: 1847, rating: 4.3, brand: "Behringer", image: "🎛️", status: "Active" },
  { id: "MT-FCA610", name: "Behringer FCA610", category: "Audio Interface", price: "€179", stock: 912, orders: 348, rating: 4.5, brand: "Behringer", image: "💻", status: "Active" },
];

const orders = [
  { id: "#MT-29847", customer: "Sound & Light GmbH", items: 3, total: "€4,497", status: "Processing", region: "Germany" },
  { id: "#MT-29846", customer: "ProAudio UK Ltd", items: 8, total: "€12,240", status: "Shipped", region: "UK" },
  { id: "#MT-29845", customer: "Studio One SRL", items: 1, total: "€4,999", status: "Delivered", region: "Italy" },
  { id: "#MT-29844", customer: "BeatMakers LLC", items: 12, total: "€1,788", status: "Processing", region: "USA" },
  { id: "#MT-29843", customer: "Tokyo Sound KK", items: 4, total: "€2,796", status: "Shipped", region: "Japan" },
];

const statusColor: Record<string, string> = {
  Processing: "bg-amber-50 text-amber-700 border-amber-200",
  Shipped: "bg-blue-50 text-blue-700 border-blue-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function ECommercePage() {
  return (
    <div>
      <PageHeader title="E-Commerce" subtitle="Global product catalog, orders, and inventory management">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          Add Product
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Revenue Today" value="€284,192" change="+18% vs yesterday" changeType="up" icon={TrendingUp} />
          <StatCard label="Orders Today" value="4,821" change="847 pending" changeType="up" icon={ShoppingCart} />
          <StatCard label="Total SKUs" value="2,847" change="10 brands · 48 families" changeType="neutral" icon={Package} iconColor="#334155" iconBg="#f1f5f9" />
          <StatCard label="Avg Order Value" value="€312" change="+€24 vs last week" changeType="up" icon={Star} iconColor="#F59E0B" iconBg="#FEF3C7" />
        </div>

        {/* Product Grid */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Product Catalog</h2>
              <p className="text-xs text-[#64748b] mt-0.5">Top performers by order volume</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
                <Filter size={12} /> Filter
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
                <Globe size={12} /> All Regions
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Product", "Category", "Brand", "Price", "Stock", "Orders", "Rating", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#f8fafc] rounded-lg border border-[#e2e8f0] flex items-center justify-center text-lg">{p.image}</div>
                        <div>
                          <p className="text-xs font-semibold text-[#0f172a]">{p.name}</p>
                          <p className="text-[10px] text-[#94a3b8]">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{p.category}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#334155]">{p.brand}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{p.price}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{p.stock.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#E7000B]">{p.orders.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star size={10} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs text-[#334155]">{p.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200">{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Order ID", "Customer", "Items", "Total", "Region", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] transition-colors">
                    <td className="px-4 py-3 text-xs font-mono font-semibold text-[#E7000B]">{o.id}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#0f172a]">{o.customer}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{o.items} items</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{o.total}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{o.region}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[o.status]}`}>{o.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
