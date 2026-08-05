import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold tracking-wider text-orange-500">POS Admin</h2>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <a href="#" className="block p-3 rounded-lg bg-slate-800 text-white font-medium">Dashboard</a>
            </li>
            <li>
              <a href="#" className="block p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">Settings</a>
            </li>
            <li>
              <a href="#" className="block p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">Orders</a>
            </li>
            <li>
              <a href="#" className="block p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">Menu Management</a>
            </li>
            <li>
              <a href="#" className="block p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">Staff</a>
            </li>
            <li>
              <a href="#" className="block p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">Tables & QR</a>
            </li>
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-700">
          <button className="w-full text-left p-3 text-red-400 hover:bg-slate-800 rounded-lg transition-colors">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        </header>

        {/* Top Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <h3 className="text-sm font-medium text-gray-500">Today's Orders</h3>
            <p className="text-4xl font-bold text-slate-800 mt-2">12</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <h3 className="text-sm font-medium text-gray-500">Today's Revenue</h3>
            <p className="text-4xl font-bold text-slate-800 mt-2">₹4,500.00</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <h3 className="text-sm font-medium text-gray-500">Pending Orders</h3>
            <p className="text-4xl font-bold text-orange-500 mt-2">3</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <h3 className="text-sm font-medium text-gray-500">Total Tables</h3>
            <p className="text-4xl font-bold text-slate-800 mt-2">8</p>
          </div>

        </div>

        {/* Quick Actions Section */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Actions</h2>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors">Manage Menu</button>
            <button className="px-6 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/20">View Orders</button>
            <button className="px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-900 transition-colors">Manage Tables</button>
          </div>
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;