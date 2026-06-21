import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/authContext';
import { useVoucher } from '../contexts/VoucherContext';
import VoucherFilterBar from '../components/VoucherFilterBar';

export default function DashboardLayout() {
  const { user, role, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, filters, handleFilterChange, handleClearFilters } = useVoucher();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row antialiased text-gray-800">
      
      {/* 📱 MOBILE TOP HEADER BAR */}
      <header className="flex items-center justify-between bg-white px-4 py-3 border-b border-gray-200 md:hidden sticky top-0 z-40 shadow-xs">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 -ml-2 text-gray-600 hover:text-gray-900 focus:outline-none"
        >
          <span className="text-2xl">☰</span>
        </button>
        <h1 className="text-base font-bold text-blue-600">Phone Repair Pro</h1>
        <div className="w-6"></div> {/* Spacer for symmetry */}
      </header>

      {/* 🖥️ MOBILE DRAWER OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* 🧭 NAVIGATION SIDEBAR (Combined Mobile Drawer & Desktop Sidebar) */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-slate-900 text-slate-200 z-50 p-5 flex flex-col justify-between transform transition-transform duration-200 ease-in-out
        md:relative md:transform-none md:flex
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="space-y-6">
          {/* Logo & Close Button */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🛠️</span>
              <span className="font-bold text-lg tracking-wide text-white">Repair Flow</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-white md:hidden text-xl p-1">
              ✕
            </button>
          </div>

          {/* Dynamic Navigation Menu Items */}
          <nav className="space-y-1.5">
            {role === 'sales' && (
              <>
                <NavLink 
                  to="/sales/create" 
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}
                >
                  <span>📝</span> <span>ဘောင်ချာအသစ်ဖွင့်ရန်</span>
                </NavLink>
                <NavLink 
                  to="/sales/records" 
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}
                >
                  <span>📋</span> <span>မှတ်တမ်းများကြည့်ရန်</span>
                </NavLink>
              </>
            )}

            {role === 'tech' && (
              <>
                <NavLink 
                  to="/tech/queue" 
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}
                >
                  <span>⚙️</span> <span>ပြင်ရန် တန်းစီဇယား</span>
                </NavLink>
                <NavLink 
                  to="/tech/completed" 
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}
                >
                  <span>✅</span> <span>ပြီးစီးခဲ့သော မှတ်တမ်းများ</span>
                </NavLink>
              </>
            )}
          </nav>
        </div>

        {/* Bottom Profile & Logout block */}
        <div className="border-t border-slate-800 pt-4 mt-auto">
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-950/30 transition-all text-left"
          >
            <span>🚪</span> <span>အကောင့်ထွက်ရန်</span>
          </button>
        </div>
      </aside>

      {/* 🚀 MAIN CONTENT AREA (WITH PERFECT VISUAL SPACING AND PADDING) */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8 overflow-y-auto">
        {location.pathname !== "/sales/create" && (
          <VoucherFilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        )}
        
        {loading && (
          <div className="bg-white p-4 rounded-xl shadow-sm text-center mb-4">
            <p className="text-xs text-gray-500">ဒေတာ ရယူနေသည်...</p>
          </div>
        )}

        <Outlet />
      </main>

    </div>
  );
}
