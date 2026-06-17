'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ShoppingBag, Users, Package, AlertCircle, DollarSign, Clock } from 'lucide-react';
import { adminAPI } from '@/services/api';
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/utils';

interface Analytics {
  stats: {
    totalOrders: number; thisMonthOrders: number; orderGrowth: number;
    totalRevenue: number; thisMonthRevenue: number; totalUsers: number;
    newUsersThisMonth: number; totalProducts: number; lowStockProducts: number; pendingOrders: number;
  };
  recentOrders: any[];
  topProducts: any[];
  monthlyRevenue: { _id: { year: number; month: number }; revenue: number; orders: number }[];
}

const MONTHS = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminAPI.getAnalytics()
      .then(({ data }) => { if (data.success) setAnalytics(data.data); })
      .finally(() => setIsLoading(false));
  }, []);

  const stats = analytics?.stats;

  const statCards = stats ? [
    { label: 'Revenus ce mois', value: formatPrice(stats.thisMonthRevenue), sub: `Total: ${formatPrice(stats.totalRevenue)}`, icon: DollarSign, color: 'text-gold-600 bg-gold-50' },
    { label: 'Commandes ce mois', value: stats.thisMonthOrders, sub: `${stats.orderGrowth > 0 ? '+' : ''}${stats.orderGrowth}% vs mois dernier`, icon: stats.orderGrowth >= 0 ? TrendingUp : TrendingDown, color: stats.orderGrowth >= 0 ? 'text-green-600 bg-green-50' : 'text-red-500 bg-red-50' },
    { label: 'Clients', value: stats.totalUsers, sub: `+${stats.newUsersThisMonth} ce mois`, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Produits', value: stats.totalProducts, sub: `${stats.lowStockProducts} stock bas`, icon: Package, color: 'text-purple-600 bg-purple-50' },
    { label: 'En attente', value: stats.pendingOrders, sub: 'Commandes à traiter', icon: Clock, color: 'text-amber-600 bg-amber-50' },
  ] : [];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl text-[#2C1810]">Dashboard</h1>
        <p className="text-sm text-mink/60 mt-1">Vue d'ensemble des performances</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[1,2,3,4,5].map(i => <div key={i} className="shimmer h-28 rounded" />)}
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {statCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-cream-200 p-5"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${card.color}`}>
                  <card.icon size={20} />
                </div>
                <p className="font-display text-2xl text-[#2C1810]">{card.value}</p>
                <p className="text-xs text-mink/60 mt-0.5">{card.label}</p>
                <p className="text-xs text-mink/40 mt-1">{card.sub}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue chart */}
            {analytics?.monthlyRevenue && analytics.monthlyRevenue.length > 0 && (
              <div className="lg:col-span-2 bg-white border border-cream-200 p-6">
                <h3 className="font-display text-xl text-[#2C1810] mb-6">Revenus mensuels</h3>
                <div className="flex items-end gap-2 h-40">
                  {analytics.monthlyRevenue.map((m, i) => {
                    const maxRev = Math.max(...analytics.monthlyRevenue.map(r => r.revenue));
                    const height = maxRev > 0 ? (m.revenue / maxRev) * 100 : 0;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full bg-gold-gradient rounded-t" style={{ height: `${height}%` }} title={formatPrice(m.revenue)} />
                        <span className="text-[10px] text-mink/50">{MONTHS[m._id.month - 1]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Top products */}
            <div className="bg-white border border-cream-200 p-6">
              <h3 className="font-display text-xl text-[#2C1810] mb-4">Top Produits</h3>
              <div className="space-y-3">
                {analytics?.topProducts.map((p, i) => (
                  <div key={p._id} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-mink/40 w-4">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#2C1810] truncate">{p.name}</p>
                      <p className="text-xs text-mink/50">{p.sold} vendus · {formatPrice(p.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent orders */}
          <div className="mt-6 bg-white border border-cream-200 p-6">
            <h3 className="font-display text-xl text-[#2C1810] mb-4">Commandes récentes</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cream-200">
                    {['N°', 'Client', 'Total', 'Statut', 'Date'].map(h => (
                      <th key={h} className="text-left py-3 px-2 text-xs tracking-wider uppercase text-mink/50 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {analytics?.recentOrders.map(order => (
                    <tr key={order._id} className="hover:bg-cream-50 transition-colors">
                      <td className="py-3 px-2 font-mono text-xs text-gold-700">{order.orderNumber}</td>
                      <td className="py-3 px-2 text-[#2C1810]">{order.user?.name || 'N/A'}</td>
                      <td className="py-3 px-2 font-medium">{formatPrice(order.total)}</td>
                      <td className="py-3 px-2">
                        <span className={`text-xs px-2 py-1 ${getOrderStatusColor(order.orderStatus)}`}>
                          {getOrderStatusLabel(order.orderStatus)}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-mink/60 text-xs">{formatDate(order.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
