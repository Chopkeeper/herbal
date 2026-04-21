import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';

export default function Production() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    workOrderNumber: '',
    materialId: '',
    productName: '',
    targetQuantity: 0,
    unit: 'pcs'
  });

  const fetchData = async () => {
    try {
      const [prodRes, matRes] = await Promise.all([
        fetch('/api/production', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }),
        fetch('/api/materials', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } })
      ]);
      const prodData = await prodRes.json();
      const matData = await matRes.json();
      setOrders(prodData);
      setMaterials(matData);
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
      const res = await fetch('/api/production', {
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
      setFormData({ workOrderNumber: '', materialId: '', productName: '', targetQuantity: 0, unit: 'pcs' });
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="p-[30px] flex flex-col gap-[20px] bg-[#050505] min-h-0">
      
      <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col">
          <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold uppercase text-[#00f2ff] tracking-[1px]">{t('sidebar.production')}</h3>
            <button 
              onClick={() => {
                setFormData({ workOrderNumber: '', materialId: materials.length > 0 ? materials[0].id : '', productName: '', targetQuantity: 0, unit: 'pcs' });
                setIsModalOpen(true);
              }}
              className="px-4 py-2 text-[10px] uppercase font-bold tracking-[1px] border border-[#00f2ff] text-[#00f2ff] hover:bg-[#00f2ff]/15 transition-colors rounded-[2px] flex items-center"
            >
              <Plus className="w-3 h-3 mr-1" /> NEW WORK ORDER
            </button>
          </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] font-sans border-collapse">
            <thead className="bg-[#101214]">
              <tr>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Work Order</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Material Used</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Product</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Target Qty</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Status</th>
              </tr>
            </thead>
            <tbody className="text-[#e0e6ed]">
              {loading ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">Loading...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">No production orders found.</td></tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{order.workOrderNumber}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] text-[#718096] font-mono text-[11px]">{order.RawMaterial ? (order.RawMaterial.code + ' - ' + order.RawMaterial.name) : '-'}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] text-[#e0e6ed]">{order.productName}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{order.targetQuantity} <span className="text-[10px] text-[#718096]">{order.unit}</span></td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <span className={`px-2 py-[2px] rounded-full text-[10px] font-bold uppercase border ${
                        order.status === 'In Process' ? 'text-[#00f2ff] bg-[#00f2ff]/10 border-[#00f2ff]' : 
                        order.status === 'Completed' ? 'text-[#00ff9d] bg-[#00ff9d]/10 border-[#00ff9d]' : 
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
              NEW WORK ORDER
              <button onClick={() => setIsModalOpen(false)} className="text-[#718096] hover:text-[#ff4e00]">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">WORK_ORDER_ID</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.workOrderNumber} onChange={e => setFormData({...formData, workOrderNumber: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">BASE_MATERIAL_USED</label>
                <select 
                  required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.materialId} onChange={e => setFormData({...formData, materialId: e.target.value})}
                >
                  <option value="" disabled>Select Raw Material</option>
                  {materials.map((m: any) => (
                    <option key={m.id} value={m.id}>{m.code} - {m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">BUILD_PRODUCT_NAME</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.productName} onChange={e => setFormData({...formData, productName: e.target.value})}
                />
              </div>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">TARGET_QTY</label>
                  <input 
                    type="number" required min="1" step="0.1"
                    className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#00f2ff] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                    value={formData.targetQuantity === '' ? '' : formData.targetQuantity} onChange={e => setFormData({...formData, targetQuantity: e.target.value === '' ? '' : parseFloat(e.target.value)})}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">UNIT</label>
                  <input 
                    type="text" required
                    className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                    value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}
                  />
                </div>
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
