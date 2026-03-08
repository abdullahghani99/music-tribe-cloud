import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { TrendingUp, Package, Truck, AlertTriangle, BarChart3, Globe } from "lucide-react";

const inventoryItems = [
  { sku: "PCB-X32-MAIN", name: "X32 Main PCB Assembly", category: "PCB", stock: 2847, reorder: 500, lead: "21 days", supplier: "PCBWay Shenzhen", status: "Healthy", demand: 284 },
  { sku: "POT-ALPS60", name: "ALPS 60mm Fader", category: "Component", stock: 48200, reorder: 10000, lead: "14 days", supplier: "ALPS Electric", status: "Healthy", demand: 4820 },
  { sku: "DSP-SHARC21", name: "ADSP-21469 SHARC DSP", category: "IC", stock: 842, reorder: 1000, lead: "45 days", supplier: "Analog Devices", status: "Low", demand: 284 },
  { sku: "XFMR-XLR48", name: "Jensen XLR Transformer", category: "Component", stock: 12480, reorder: 2000, lead: "28 days", supplier: "Jensen Transformers", status: "Healthy", demand: 1248 },
  { sku: "DISP-OLED128", name: "128x64 OLED Display", category: "Display", stock: 284, reorder: 500, lead: "35 days", supplier: "Winstar Display", status: "Critical", demand: 142 },
  { sku: "CAP-NICHE4700", name: "4700µF Electrolytic Cap", category: "Component", stock: 184200, reorder: 20000, lead: "7 days", supplier: "Nichicon", status: "Healthy", demand: 18420 },
];

const shipments = [
  { id: "SHP-28471", from: "Zhongshan Factory", to: "Rotterdam DC", items: 2847, weight: "18.4T", status: "In Transit", eta: "Mar 12", carrier: "Hapag-Lloyd" },
  { id: "SHP-28470", from: "Jiangmen Factory", to: "Chicago DC", items: 1204, weight: "8.2T", status: "Arrived", eta: "Mar 5", carrier: "COSCO" },
  { id: "SHP-28469", from: "Rotterdam DC", to: "Frankfurt Partner", items: 284, weight: "1.8T", status: "Delivered", eta: "Mar 4", carrier: "DHL" },
  { id: "SHP-28468", from: "Zhongshan Factory", to: "Singapore Hub", items: 921, weight: "6.1T", status: "In Transit", eta: "Mar 10", carrier: "MSC" },
];

const statusColor: Record<string, string> = {
  Healthy: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Low: "bg-amber-50 text-amber-700 border-amber-200",
  Critical: "bg-rose-50 text-rose-700 border-rose-200",
};

const shipStatusColor: Record<string, string> = {
  "In Transit": "bg-blue-50 text-blue-700 border-blue-200",
  Arrived: "bg-amber-50 text-amber-700 border-amber-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function SupplyChainPage() {
  return (
    <div>
      <PageHeader title="Demand & SCM" subtitle="Supply chain management, inventory, and demand forecasting — AGT.DEMA powered" />
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Inventory Value" value="€12.4M" change="8,421 unique SKUs" changeType="neutral" icon={Package} />
          <StatCard label="Demand Accuracy" value="94.2%" change="AGT.DEMA forecast" changeType="up" icon={TrendingUp} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Active Shipments" value="84" change="6 modes of transport" changeType="neutral" icon={Truck} iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="Supply Risk Items" value="3" change="2 critical, 1 low" changeType="down" icon={AlertTriangle} iconColor="#F59E0B" iconBg="#FEF3C7" />
        </div>

        {/* Inventory Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Critical Inventory — AGT.DEMA Monitored</h2>
            <p className="text-xs text-[#64748b] mt-0.5">AI-powered demand forecasting with 94.2% accuracy</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["SKU", "Component", "Category", "Stock", "Reorder Point", "Daily Demand", "Lead Time", "Supplier", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inventoryItems.map((item) => (
                  <tr key={item.sku} className={`border-b border-[#f1f5f9] hover:bg-[#fafafa] transition-colors ${item.status === "Critical" ? "bg-rose-50/30" : item.status === "Low" ? "bg-amber-50/20" : ""}`}>
                    <td className="px-4 py-3 text-xs font-mono text-[#64748b]">{item.sku}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#0f172a]">{item.name}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{item.category}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{item.stock.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{item.reorder.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{item.demand.toLocaleString()}/day</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{item.lead}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{item.supplier}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[item.status]}`}>{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Active Shipments */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Active Shipments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Shipment ID", "From", "To", "Items", "Weight", "Carrier", "ETA", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shipments.map((s) => (
                  <tr key={s.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa]">
                    <td className="px-4 py-3 text-xs font-mono font-semibold text-[#E7000B]">{s.id}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{s.from}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{s.to}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{s.items.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{s.weight}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{s.carrier}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#0f172a]">{s.eta}</td>
                    <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${shipStatusColor[s.status]}`}>{s.status}</span></td>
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
