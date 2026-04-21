import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Material {
  id: number;
  code: string;
  name: string;
  description: string;
  unit: string;
  safetyStock: number;
}

export default function Materials() {
  const { t } = useTranslation();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<Material>>({
    code: '', name: '', description: '', unit: 'kg', safetyStock: 0
  });

  const fetchMaterials = async () => {
    try {
      const res = await fetch('/api/materials', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setMaterials(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = formData.id ? `/api/materials/${formData.id}` : '/api/materials';
      const method = formData.id ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });
      
      if (!res.ok) throw new Error('Action failed');
      
      await fetchMaterials();
      setIsModalOpen(false);
      setFormData({ code: '', name: '', description: '', unit: 'kg', safetyStock: 0 });
    } catch (err) {
      console.error((err as Error).message);
    }
  };

  const handleDelete = async (id: number) => {
    // Removed confirm window to prevent blocking in iframe
    try {
      const res = await fetch(`/api/materials/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (!res.ok) throw new Error('Failed to delete');
      await fetchMaterials();
    } catch (err) {
      console.error((err as Error).message);
    }
  };

  return (
    <div className="p-[30px] flex flex-col gap-[20px] bg-[#050505] min-h-0">
      
      <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col">
          <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold uppercase text-[#00f2ff] tracking-[1px]">{t('materials.title')}</h3>
            <button 
              onClick={() => {
                setFormData({ code: '', name: '', description: '', unit: 'kg', safetyStock: 0 });
                setIsModalOpen(true);
              }}
              className="px-4 py-2 text-[10px] uppercase font-bold tracking-[1px] border border-[#00f2ff] text-[#00f2ff] hover:bg-[#00f2ff]/15 transition-colors rounded-[2px]"
            >
              + {t('materials.addMat')}
            </button>
          </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] font-sans border-collapse">
            <thead className="bg-[#101214]">
              <tr>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('materials.sku')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('materials.name')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('materials.unit')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('materials.minStock')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px] text-right">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="text-[#e0e6ed]">
              {loading ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">Loading master data...</td></tr>
              ) : materials.length === 0 ? (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">No materials found.</td></tr>
              ) : (
                materials.map((m) => (
                  <tr key={m.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{m.code}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <div className="font-medium text-[#e0e6ed]">{m.name}</div>
                      <div className="text-[10px] text-[#718096] mt-1 line-clamp-1">{m.description}</div>
                    </td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">{m.unit}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">
                      {m.safetyStock} {m.unit}
                    </td>
                    <td className="px-5 py-3 border-b border-white/[0.03] text-right space-x-2">
                      <button 
                        onClick={() => { setFormData(m); setIsModalOpen(true); }}
                        className="px-2 py-1 text-[10px] uppercase font-bold tracking-[1px] border border-[#718096] text-[#718096] hover:text-[#00f2ff] hover:border-[#00f2ff] rounded-[2px]"
                      >
                        {t('common.edit')}
                      </button>
                      <button 
                        onClick={() => handleDelete(m.id)}
                        className="px-2 py-1 text-[10px] uppercase font-bold tracking-[1px] border border-[#718096] text-[#718096] hover:text-[#ff4e00] hover:border-[#ff4e00] rounded-[2px]"
                      >
                        {t('common.delete')}
                      </button>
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
              {formData.id ? t('materials.editMat') : t('materials.addMat')}
              <button onClick={() => setIsModalOpen(false)} className="text-[#718096] hover:text-[#ff4e00]">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">MDL_CODE</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">MDL_NAME</label>
                <input 
                  type="text" required
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">DESC_BLOCK</label>
                <textarea 
                  className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none resize-none"
                  rows={2}
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">MDL_UNIT</label>
                  <select 
                    className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#e0e6ed] rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                    value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="L">Liters (L)</option>
                    <option value="pcs">Pieces (pcs)</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-[1px] text-[#00f2ff] mb-2 font-mono">SAFE_STOCK</label>
                  <input 
                    type="number" required min="0" step="0.1"
                    className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#00f2ff] font-mono rounded-[2px] px-3 py-2 text-[12px] focus:border-[#00f2ff] focus:outline-none"
                    value={formData.safetyStock === '' ? '' : formData.safetyStock} onChange={e => setFormData({...formData, safetyStock: e.target.value === '' ? '' : parseFloat(e.target.value)})}
                  />
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-[#718096] text-[#718096] uppercase text-[10px] font-bold tracking-[1px] rounded-[2px] hover:text-[#e0e6ed]">
                  ABORT
                </button>
                <button type="submit" className="px-4 py-2 bg-[#00f2ff]/10 border border-[#00f2ff] text-[#00f2ff] uppercase text-[10px] font-bold tracking-[1px] rounded-[2px] hover:bg-[#00f2ff] hover:text-[#050505]">
                  COMMIT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
