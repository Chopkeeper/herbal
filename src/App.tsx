/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SidebarLayout } from './components/layout/SidebarLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Materials from './pages/Materials';
import Inventory from './pages/Inventory';
import Production from './pages/Production';
import Purchasing from './pages/Purchasing';
import QC from './pages/QC';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes inside Sidebar */}
        <Route path="/" element={<SidebarLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="materials" element={<Materials />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="production" element={<Production />} />
          <Route path="purchases" element={<Purchasing />} />
          <Route path="qc" element={<QC />} />
          {/* Default fallback inside layout for not-yet-implemented pages */}
          <Route path="*" element={
            <div className="flex items-center justify-center h-full text-zinc-500 font-mono text-sm border-2 border-dashed border-zinc-800 rounded-xl">
              [ MODULE NOT YET INITIALIZED ]
            </div>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

