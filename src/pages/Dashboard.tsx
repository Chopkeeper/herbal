import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';

const mockData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
  { name: 'Jul', value: 3490 },
];

export default function Dashboard() {
  const { t } = useTranslation();

  const cards = [
    { title: t('sidebar.materials'), value: '1,248.5 kg', note: '+2.4% vs last week', noteColor: 'text-[#00ff9d]' },
    { title: t('dashboard.activeBatches'), value: '14 UNITS', note: '3 in Extraction Phase', noteColor: 'text-[#00f2ff]' },
    { title: t('sidebar.qc'), value: '08 LOTS', note: 'Attention required', noteColor: 'text-[#ff4e00]' },
    { title: t('dashboard.sysLogs'), value: '4.2k VIALS', note: 'Quota 84% complete', noteColor: 'text-[#718096]' },
  ];

  return (
    <div className="p-[30px] flex flex-col gap-[30px] w-full min-h-0 bg-[#050505]">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px] w-full">
        {cards.map((c, i) => (
          <div key={i} className="bg-[#101214] border border-[#00f2ff]/15 p-5 rounded-[4px] relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-[#00f2ff] opacity-50"></div>
            <div className="text-[10px] uppercase text-[#718096] mb-2 tracking-[1px] font-sans">{c.title}</div>
            <div className="font-mono text-[24px] text-[#00f2ff] drop-shadow-[0_0_10px_rgba(0,242,255,0.15)] leading-tight">{c.value}</div>
            <div className={`text-[10px] mt-1 font-sans ${c.noteColor}`}>{c.note}</div>
          </div>
        ))}
      </div>

      {/* Lower Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px] w-full">
        <div className="lg:col-span-2 bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col min-h-[300px]">
          <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold uppercase text-[#00f2ff] tracking-[1px]">{t('dashboard.title')}</h3>
            <div className="text-[10px] text-[#00f2ff] tracking-[1px]">{t('dashboard.autoRefresh')}</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px] font-sans border-collapse">
              <thead className="bg-[#101214]">
                <tr>
                  <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Batch ID</th>
                  <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Product Name</th>
                  <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Phase</th>
                  <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">Start Time</th>
                  <th className="font-normal px-5 py-3 border-b border-[#00f2ff]/15 text-[#718096] uppercase text-[10px] tracking-[1px]">QC Status</th>
                </tr>
              </thead>
              <tbody className="text-[#e0e6ed]">
                {[
                  { id: '#HT-9902', name: 'Ginseng Concentrate X', phase: 'Extraction', time: '08:30:12', status: 'Pass', type: 'pass' },
                  { id: '#HT-9904', name: 'Ashwagandha Root Pwd', phase: 'Drying', time: '09:15:44', status: 'Pending', type: 'pending' },
                  { id: '#HT-9905', name: 'Echinacea Liquid Ext', phase: 'Filtration', time: '10:02:11', status: 'Pass', type: 'pass' },
                  { id: '#HT-9907', name: 'Turmeric Curcumin C3', phase: 'Formulation', time: '11:20:05', status: 'In Queue', type: 'pending' },
                  { id: '#HT-9909', name: 'Holy Basil Tincture', phase: 'Packaging', time: '13:45:30', status: 'Final QC', type: 'pass' },
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[#00f2ff]">{row.id}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">{row.name}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">{row.phase}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03] font-mono text-[11px]">{row.time}</td>
                    <td className="px-5 py-3 border-b border-white/[0.03]">
                      <span className={`px-2 py-[2px] rounded-full text-[10px] font-bold uppercase border ${
                        row.type === 'pass' ? 'text-[#00ff9d] bg-[#00ff9d]/10 border-[#00ff9d]' : 'text-[#f6ad55] bg-[#f6ad55]/10 border-[#f6ad55]'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#101214] border border-[#00f2ff]/15 rounded-[4px] flex flex-col">
          <div className="px-5 py-[15px] border-b border-[#00f2ff]/15 flex items-center justify-between">
            <h3 className="text-[12px] font-semibold uppercase text-[#00f2ff] tracking-[1px]">{t('dashboard.resourceDist')}</h3>
          </div>
          <div className="p-5 flex flex-col gap-[15px]">
            <div className="flex items-center gap-[15px] text-[11px]">
              <div className="w-[120px]">
                <div className="mb-1 text-[#e0e6ed]">Storage Capacity</div>
                <div className="font-mono text-[#00f2ff]">78%</div>
              </div>
              <div className="flex-1 h-1 bg-[#2d3748] rounded-[2px] relative">
                <div className="absolute top-0 left-0 h-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] rounded-[2px] w-[78%]"></div>
              </div>
            </div>
            
            <div className="flex items-center gap-[15px] text-[11px]">
              <div className="w-[120px]">
                <div className="mb-1 text-[#e0e6ed]">Machine Uptime</div>
                <div className="font-mono text-[#00f2ff]">94.2%</div>
              </div>
              <div className="flex-1 h-1 bg-[#2d3748] rounded-[2px] relative">
                <div className="absolute top-0 left-0 h-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] rounded-[2px] w-[94.2%]"></div>
              </div>
            </div>

            <div className="flex items-center gap-[15px] text-[11px]">
              <div className="w-[120px]">
                <div className="mb-1 text-[#e0e6ed]">Waste Percentage</div>
                <div className="font-mono text-[#00f2ff]">1.4%</div>
              </div>
              <div className="flex-1 h-1 bg-[#2d3748] rounded-[2px] relative">
                <div className="absolute top-0 left-0 h-full bg-[#00ff9d] shadow-[0_0_8px_#00ff9d] rounded-[2px] w-[15%]"></div>
              </div>
            </div>

            <div className="mt-5 p-[15px] border border-dashed border-[#00f2ff]/15 text-[10px] leading-relaxed font-mono">
              <div className="text-[#00f2ff] mb-[5px] tracking-[1px]">SYSTEM LOGS:</div>
              <div className="text-[#e0e6ed] opacity-80">[14:02] Batch #HT-9902 QC Passed.</div>
              <div className="text-[#e0e6ed] opacity-80">[14:15] Delivery Order #DO-882 Created.</div>
              <div className="text-[#e0e6ed] opacity-80">[14:30] Low Stock Alert: Glass Vials (50ml).</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
