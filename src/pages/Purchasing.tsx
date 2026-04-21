import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';

export default function Purchasing() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    poNumber: '',
    supplierName: '',
    totalAmount: 0,
    expectedDate: ''
  });

  const fetchData = async () => {
    try {
      const res = await fetch('/api/purchases', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/purchases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Action failed');
      }
      await fetchData();
      setIsModalOpen(false);
      setFormData({ poNumber: '', supplierName: '', totalAmount: 0, expectedDate: '' });
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="p-[30px] flex flex-col gap-[20px] bg-[#050505] min-h-0">
      
      <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col">
          <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold uppercase text-[#00f2ff] tracking-[1px]">{t('sidebar.purchasing')}</h3>
            <button 
              onClick={() => {
                setFormData({ poNumber: '', supplierName: '', totalAmount: 0, expectedDate: '' });
                setIsModalOpen(true);
              }}
              className="px-4 py-2 text-[10px] uppercase font-bold tracking-[1px] border border-[#00f2ff] text-[#00f2ff] hover:bg-[#00f2ff]/15 transition-colors rounded-[2px] flex items-center"
            >
              <Plus className="w-3 h-3 mr-1" /> CREATE P.O.
            </button>
          </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] font-sans border-collapse">
            <thead className="bg-[#101214]">
              <tr>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">PO Number</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Supplier</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Amount ($)</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Status</th>
              </tr>
            </thead>
            <tbody className="text-[#e0e6ed]">
              {loading ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">Loading...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">No purchase orders found.</td></tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{order.poNumber}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] text-[#e0e6ed]">{order.supplierName}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{order.totalAmount}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <span className={`px-2 py-[2px] rounded-full text-[10px] font-bold uppercase border ${
                        order.status === 'Ordered' ? 'text-[#f6ad55] bg-[#f6ad55]/10 border-[#f6ad55]' : 
                        order.status === 'Received' ? 'text-[#00ff9d] bg-[#00ff9d]/10 border-[#00ff9d]' : 
                        'text-[#718096] bg-[#718096]/10 border-[#718096]'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/80 px-4">
          <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] max-w-md w-full">
            <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 text-[#00f2ff] text-[12px] uppercase tracking-[1px] font-bold flex items-center justify-between">
              CREATE PURCHASE ORDER
              <button onClick={() => setIsModalOpen(false)} className="text-[#718096] hover:text-[#ff4e00]">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">PO_NUMBER</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.poNumber} onChange={e => setFormData({...formData, poNumber: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">SUPPLIER</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.supplierName} onChange={e => setFormData({...formData, supplierName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">TOTAL_AMOUNT</label>
                <input 
                  type="number" required min="0" step="0.01"
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#00f2ff] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.totalAmount === '' ? '' : formData.totalAmount} onChange={e => setFormData({...formData, totalAmount: e.target.value === '' ? '' : parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">EXPECTED_DATE</label>
                <input 
                  type="date"
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none [color-scheme:dark]"
                  value={formData.expectedDate} onChange={e => setFormData({...formData, expectedDate: e.target.value})}
                />
              </div>
              <div className="pt-4 flex justify-end space-x-3 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-[#718096] text-[#718096] uppercase text-[10px] font-bold tracking-[1px] rounded-[2px] hover:text-[#e0e6ed]">
                  {t('common.cancel')}
                </button>
                <button type="submit" className="px-4 py-2 bg-[#00f2ff]/10 border border-[#00f2ff] text-[#00f2ff] uppercase text-[10px] font-bold tracking-[1px] rounded-[2px] hover:bg-[#00f2ff] hover:text-[#050505]">
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
