import { motion } from 'framer-motion';
import {
    Users,
    ShoppingBag,
    DollarSign,
    WashingMachine,
    TrendingUp,
    Clock,
    CheckCircle,
    AlertCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppStore } from '@/store/useAppStore';

const stats = [
    {
        label: 'Total Pengguna',
        value: '128',
        change: '+12%',
        positive: true,
        icon: Users,
        color: 'from-blue-500 to-blue-600',
        bg: 'bg-blue-50',
        textColor: 'text-blue-600',
    },
    {
        label: 'Pesanan Bulan Ini',
        value: '342',
        change: '+8%',
        positive: true,
        icon: ShoppingBag,
        color: 'from-emerald-500 to-emerald-600',
        bg: 'bg-emerald-50',
        textColor: 'text-emerald-600',
    },
    {
        label: 'Total Pendapatan',
        value: 'Rp 8.4jt',
        change: '+23%',
        positive: true,
        icon: DollarSign,
        color: 'from-violet-500 to-violet-600',
        bg: 'bg-violet-50',
        textColor: 'text-violet-600',
    },
    {
        label: 'Layanan Aktif',
        value: '6',
        change: '0%',
        positive: true,
        icon: WashingMachine,
        color: 'from-amber-500 to-amber-600',
        bg: 'bg-amber-50',
        textColor: 'text-amber-600',
    },
];

const recentOrders = [
    { id: '#1042', customer: 'Budi Santoso', service: 'Cuci + Setrika', status: 'Selesai', amount: 'Rp 38.000' },
    { id: '#1041', customer: 'Siti Rahayu', service: 'Cuci Kiloan', status: 'Proses', amount: 'Rp 22.000' },
    { id: '#1040', customer: 'Ahmad Fauzi', service: 'Express 3 Jam', status: 'Antrian', amount: 'Rp 55.000' },
    { id: '#1039', customer: 'Dewi Lestari', service: 'Cuci Sepatu', status: 'Selesai', amount: 'Rp 45.000' },
    { id: '#1038', customer: 'Rudi Hartono', service: 'Cuci + Setrika', status: 'Selesai', amount: 'Rp 38.000' },
];

const statusConfig: Record<string, { icon: any; color: string; bg: string }> = {
    Selesai: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    Proses: { icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    Antrian: { icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
};

export const DashboardContent = () => {
    const user = useAppStore((s: { user: any }) => s.user);

    return (
        <div className="p-6 space-y-6">
            {/* Welcome */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <h2 className="text-2xl font-bold text-slate-800">
                    Selamat Datang, {user?.name || 'Admin'}! 👋
                </h2>
                <p className="text-slate-500 mt-1 text-sm">
                    Berikut adalah ringkasan aktivitas Maulana Laundry hari ini.
                </p>
            </motion.div>

            {/* Stats Grid — 4 col, relative/absolute icon, min-h 160px */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                        >
                            {/* position:relative is set here so absolute icon stays inside padding boundary */}
                            <Card className="relative overflow-hidden min-h-[160px] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 border-slate-200">
                                {/* Colored accent bar */}
                                <div className={`h-1 w-full bg-gradient-to-r ${stat.color}`} />

                                {/* Icon: absolute, top-right, within padding area (24px inset) */}
                                <div
                                    className={`absolute top-6 right-6 w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${stat.color} shadow-md`}
                                >
                                    <Icon className="w-5 h-5 text-white" />
                                </div>

                                {/* Content: full padding, icon has right-16 guard so text won't overlap */}
                                <CardContent className="p-6 pt-5 flex flex-col justify-between min-h-[calc(160px-4px)]">
                                    {/* Label — right padding keeps it clear of the icon */}
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider pr-14 leading-tight">
                                        {stat.label}
                                    </p>

                                    {/* Value + trend */}
                                    <div className="mt-4">
                                        <p className="text-3xl font-extrabold text-slate-800 leading-none tracking-tight">
                                            {stat.value}
                                        </p>
                                        <div className="flex items-center gap-1 mt-2">
                                            <TrendingUp className={`w-3 h-3 ${stat.textColor}`} />
                                            <span className={`text-xs font-semibold ${stat.textColor}`}>{stat.change}</span>
                                            <span className="text-xs text-slate-400">vs bulan lalu</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>

            {/* Recent Orders */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
            >
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base font-semibold text-slate-800">Pesanan Terbaru</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        <th className="text-left px-6 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">ID</th>
                                        <th className="text-left px-6 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Pelanggan</th>
                                        <th className="text-left px-6 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Layanan</th>
                                        <th className="text-left px-6 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Status</th>
                                        <th className="text-right px-6 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map((order, i) => {
                                        const s = statusConfig[order.status];
                                        const StatusIcon = s.icon;
                                        return (
                                            <tr key={order.id} className={i < recentOrders.length - 1 ? 'border-b border-slate-50' : ''}>
                                                <td className="px-6 py-3.5 font-mono text-slate-600 font-medium">{order.id}</td>
                                                <td className="px-6 py-3.5 text-slate-700">{order.customer}</td>
                                                <td className="px-6 py-3.5 text-slate-600">{order.service}</td>
                                                <td className="px-6 py-3.5">
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.color}`}>
                                                        <StatusIcon className="w-3 h-3" />
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3.5 text-right font-medium text-slate-700">{order.amount}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
};
