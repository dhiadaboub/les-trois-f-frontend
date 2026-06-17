'use client';
import { useState, useEffect } from 'react';
import { ordersAPI } from '@/services/api';
import { Order } from '@/types';
import { formatPrice, formatDate, getOrderStatusLabel, getOrderStatusColor } from '@/utils';
import toast from 'react-hot-toast';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order|null>(null);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await ordersAPI.getAll({ status: statusFilter || undefined });
        setOrders(data.data);
      } catch { toast.error('Erreur'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [statusFilter]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await ordersAPI.updateStatus(id, status);
      setOrders(prev => prev.map(o => o._id===id ? {...o, orderStatus: status as Order['orderStatus']} : o));
      if (selected?._id===id) setSelected(prev => prev ? {...prev, orderStatus: status as Order['orderStatus']} : null);
      toast.success('Statut mis à jour');
    } catch { toast.error('Erreur'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl">Commandes</h1>
        <select className="luxury-input w-auto text-sm" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
          <option value="">Tous les statuts</option>
          {['pending','confirmed','processing','shipped','delivered','cancelled'].map(s=>(
            <option key={s} value={s}>{getOrderStatusLabel(s)}</option>
          ))}
        </select>
      </div>
      <div className="bg-white border border-cream-200 overflow-hidden">
        {loading ? <div className="shimmer h-64" /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-100 border-b border-cream-200">
                <tr>
                  {['N°','Client','Total','Statut','Date','Actions'].map(h=>(
                    <th key={h} className="px-5 py-3 text-left text-xs tracking-wider uppercase text-mink">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {orders.map(order => (
                  <tr key={order._id} className="hover:bg-cream-50 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-gold-700">{order.orderNumber}</td>
                    <td className="px-5 py-3">
                      <div className="font-medium">{(order.user as {name:string})?.name || order.shippingAddress.name}</div>
                      <div className="text-xs text-mink/60">{order.shippingAddress.email}</div>
                    </td>
                    <td className="px-5 py-3 font-medium">{formatPrice(order.total)}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2.5 py-1 text-xs font-medium tracking-wider ${getOrderStatusColor(order.orderStatus)}`}>
                        {getOrderStatusLabel(order.orderStatus)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-mink/70">{formatDate(order.createdAt)}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={()=>setSelected(order)} className="text-xs text-gold-700 hover:underline">Voir</button>
                        {order.orderStatus === 'pending' && (
                          <button onClick={()=>updateStatus(order._id,'confirmed')} className="text-xs text-blue-600 hover:underline">Confirmer</button>
                        )}
                        {order.orderStatus === 'confirmed' && (
                          <button onClick={()=>updateStatus(order._id,'shipped')} className="text-xs text-indigo-600 hover:underline">Expédier</button>
                        )}
                        {order.orderStatus === 'shipped' && (
                          <button onClick={()=>updateStatus(order._id,'delivered')} className="text-xs text-green-600 hover:underline">Livré</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {orders.length === 0 && <div className="text-center py-16 text-mink/40">Aucune commande</div>}
          </div>
        )}
      </div>
      {/* Order Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={()=>setSelected(null)}>
          <div className="bg-white max-w-lg w-full p-8 max-h-[80vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
            <h2 className="font-display text-2xl mb-4">Commande {selected.orderNumber}</h2>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div><span className="text-mink/60">Client:</span> <span className="font-medium">{selected.shippingAddress.name}</span></div>
                <div><span className="text-mink/60">Tél:</span> {selected.shippingAddress.phone}</div>
                <div><span className="text-mink/60">Email:</span> {selected.shippingAddress.email}</div>
                <div><span className="text-mink/60">Ville:</span> {selected.shippingAddress.city}</div>
              </div>
              <div className="gold-divider my-3" />
              <div className="space-y-2">
                {selected.items.map(item => (
                  <div key={item._id} className="flex justify-between">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="gold-divider my-3" />
              <div className="flex justify-between font-medium text-base">
                <span>Total</span><span>{formatPrice(selected.total)}</span>
              </div>
              <div className="mt-4">
                <label className="text-xs tracking-wider uppercase text-mink block mb-2">Changer statut</label>
                <select className="luxury-input text-sm" value={selected.orderStatus}
                  onChange={e=>updateStatus(selected._id, e.target.value)}>
                  {['pending','confirmed','processing','shipped','delivered','cancelled'].map(s=>(
                    <option key={s} value={s}>{getOrderStatusLabel(s)}</option>
                  ))}
                </select>
              </div>
            </div>
            <button onClick={()=>setSelected(null)} className="btn-outline-gold w-full mt-6">Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}
