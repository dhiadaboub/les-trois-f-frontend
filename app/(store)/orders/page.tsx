'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import { ordersAPI } from '@/services/api';
import { Order } from '@/types';
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/utils';
import { useAuth } from '@/context/AuthContext';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) return;
    ordersAPI.getMyOrders().then(({ data }) => {
      if (data.success) setOrders(data.data);
    }).finally(() => setIsLoading(false));
  }, [isAuthenticated]);

  if (!isAuthenticated) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="font-display text-2xl text-mink/60 mb-6">Veuillez vous connecter</p>
        <Link href="/login" className="btn-gold">Se connecter</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="bg-white border-b border-cream-200 py-10">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="section-title">Mes Commandes</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {isLoading ? (
          <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="shimmer h-32 w-full" />)}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={64} className="text-cream-300 mx-auto mb-6" />
            <p className="font-display text-3xl text-mink/40 mb-4">Aucune commande</p>
            <Link href="/boutique" className="btn-gold">Découvrir la boutique</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-cream-200 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display text-lg text-[#2C1810]">{order.orderNumber}</h3>
                      <span className={`text-xs px-2.5 py-1 font-body ${getOrderStatusColor(order.orderStatus)}`}>
                        {getOrderStatusLabel(order.orderStatus)}
                      </span>
                    </div>
                    <p className="text-xs text-mink/60">{formatDate(order.createdAt)} · {order.items.length} article{order.items.length > 1 ? 's' : ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-xl text-[#2C1810]">{formatPrice(order.total)}</p>
                    <p className="text-xs text-mink/50 capitalize">{order.paymentMethod.replace('_', ' ')}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-cream-100">
                  <div className="flex flex-wrap gap-2">
                    {order.items.slice(0, 3).map(item => (
                      <span key={item._id} className="text-xs bg-cream-100 px-3 py-1.5 text-mink">
                        {item.name} × {item.quantity}
                      </span>
                    ))}
                    {order.items.length > 3 && (
                      <span className="text-xs text-mink/50">+{order.items.length - 3} autre{order.items.length - 3 > 1 ? 's' : ''}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
