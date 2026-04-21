import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, XCircle } from 'lucide-react';

export default function QC() {
  const { t } = useTranslation();
  const [inventory, setInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingQC = async () => {
    try {
      const res = await fetch('/api/inventory', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      // Filter only Pending QC locally for now, since API returns all
      setInventory(data.filter((item: any) => item.status === 'Pending QC'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingQC();
  }, []);

  const handleQC = async (id: number, status: 'Approved' | 'Rejected') => {
    // Remove confirm window to prevent blocking in iframe preview
    try {
      const res = await fetch(`/api/inventory/${id}/qc`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status })
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Action failed');
      }
      await fetchPendingQC(); // Refresh list
    } catch (err: any) {
      console.error(err.message);
    }
  };

  return (
    <div className="p-[30px] flex flex-col gap-[20px] bg-[#050505] min-h-0">
      
      <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col">
        <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
          <h3 className="text-[12px] font-semibold uppercase text-[#ff4e00] tracking-[1px]">{t('qc.title')} - PENDING QUEUE</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px] font-sans border-collapse">
            <thead className="bg-[#101214]">
              <tr>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('qc.lot')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('qc.item')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">{t('inventory.quantity')}</th>
                <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px] text-right">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="text-[#e0e6ed]">
              {loading ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">Loading QC data...</td></tr>
              ) : inventory.length === 0 ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-[#718096] uppercase text-[10px] tracking-[1px]">No items pending QC.</td></tr>
              ) : (
                inventory.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{inv.batchNumber}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <div className="font-medium text-[#e0e6ed]">{inv.RawMaterial?.name}</div>
                      <div className="text-[10px] text-[#718096] mt-1 font-mono">{inv.RawMaterial?.code}</div>
                    </td>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#e0e6ed]">
                      {inv.quantity} <span className="text-[#718096] text-[10px]">{inv.RawMaterial?.unit}</span>
                    </td>
                    <td className="px-5 py-3 border-b border-white/[0.03] text-right space-x-2">
                      <button 
                        onClick={() => handleQC(inv.id, 'Approved')}
                        className="px-3 py-1 flex items-center justify-inline gap-1 ml-auto text-[10px] inline-flex uppercase font-bold tracking-[1px] border border-[#00ff9d] text-[#00ff9d] hover:bg-[#00ff9d]/10 rounded-[2px]"
                      >
                        <CheckCircle className="w-3 h-3" /> {t('qc.approve')}
                      </button>
                      <button 
                        onClick={() => handleQC(inv.id, 'Rejected')}
                        className="px-3 py-1 flex items-center justify-inline gap-1 ml-auto text-[10px] inline-flex uppercase font-bold tracking-[1px] border border-[#ff4e00] text-[#ff4e00] hover:bg-[#ff4e00]/10 rounded-[2px] mt-2"
                      >
                        <XCircle className="w-3 h-3" /> {t('qc.reject')}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
