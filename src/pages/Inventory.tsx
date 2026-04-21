import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';

export default function Inventory() {
  const { t } = useTranslation();
  const [inventory, setInventory] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    materialId: '',
    batchNumber: '',
    quantity: 0,
    location: '',
    expiryDate: ''
  });

  const fetchData = async () => {
    try {
      const [invRes, matRes] = await Promise.all([
        fetch('/api/inventory', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }),
        fetch('/api/materials', { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } })
      ]);
      const invData = await invRes.json();
      const matData = await matRes.json();
      setInventory(invData);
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
      const res = await fetch('/api/inventory/receive', {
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
      setFormData({ materialId: '', batchNumber: '', quantity: 0, location: '', expiryDate: '' });
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="p-[30px] flex flex-col gap-[20px] bg-[#050505] min-h-0">
      
      <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col">
          <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold uppercase text-[#00f2ff] tracking-[1px]">{t('inventory.title')}</h3>
            <button 
              onClick={() => {
                setFormData({ materialId: materials[0]?.id || '', batchNumber: '', quantity: 0, location: '', expiryDate: '' });
                setIsModalOpen(true);
              }}
              className="px-4 py-2 text-[10px] uppercase font-bold tracking-[1px] border border-[#00f2ff] text-[#00f2ff] hover:bg-[#00f2ff]/15 transition-colors rounded-[2px] flex items-center"
            >
              <Plus className="w-3 h-3 mr-1" /> {t('inventory.addStock')}
            </button>
          </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] font-sans border-collapse">
            <thead className="bg-[#101214]">
              <tr>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('inventory.batch')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('inventory.material')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('inventory.quantity')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('inventory.location')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('inventory.status')}</th>
              </tr>
            </thead>
            <tbody className="text-[#e0e6ed]">
              {loading ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">Loading...</td></tr>
              ) : inventory.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">No inventory records found.</td></tr>
              ) : (
                inventory.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{inv.batchNumber}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <div className="font-medium text-[#e0e6ed]">{inv.RawMaterial?.name}</div>
                      <div className="text-[10px] text-[#718096] mt-1 font-mono">{inv.RawMaterial?.code}</div>
                    </td>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">
                      {inv.quantity} <span className="text-[#718096] text-[10px]">{inv.RawMaterial?.unit}</span>
                    </td>
                    <td className="px-5 py-3 border-b border-white/[0.03] text-[#e0e6ed]">{inv.location || '-'}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <span className={`px-2 py-[2px] rounded-full text-[10px] font-bold uppercase border ${
                        inv.status === 'Approved' ? 'text-[#00ff9d] bg-[#00ff9d]/10 border-[#00ff9d]' : 
                        inv.status === 'Rejected' ? 'text-[#ff4e00] bg-[#ff4e00]/10 border-[#ff4e00]' : 
                        'text-[#f6ad55] bg-[#f6ad55]/10 border-[#f6ad55]'
                      }`}>
                        {inv.status === 'Pending QC' ? t('qc.pending') : inv.status === 'Approved' ? t('qc.approved') : t('qc.rejected')}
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
              {t('inventory.addStock')}
              <button onClick={() => setIsModalOpen(false)} className="text-[#718096] hover:text-[#ff4e00]">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">MATERIAL</label>
                <select 
                  required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.materialId} onChange={e => setFormData({...formData, materialId: e.target.value})}
                >
                  <option value="" disabled>Select Material</option>
                  {materials.map(m => (
                    <option key={m.id} value={m.id}>{m.code} - {m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">BATCH_NO</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.batchNumber} onChange={e => setFormData({...formData, batchNumber: e.target.value})}
                />
              </div>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">QUANTITY</label>
                   <input 
                    type="number" required min="0.01" step="0.01"
                    className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#00f2ff] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                    value={formData.quantity === '' ? '' : formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value === '' ? '' : parseFloat(e.target.value)})}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">LOCATION</label>
                  <input 
                    type="text"
                    className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                    value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">EXPIRY_DATE</label>
                <input 
                  type="date"
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none [color-scheme:dark]"
                  value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})}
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
