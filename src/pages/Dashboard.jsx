import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, FileText, Users, TrendingUp, ArrowUpRight, ArrowDownRight, Clock, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const [stats, setStats] = useState([
    { title: 'Total Revenue', value: '₹0.00', change: '0%', icon: IndianRupee, trend: 'up' },
    { title: 'Total Invoices', value: '0', change: '0%', icon: FileText, trend: 'up' },
    { title: 'Paid Invoices', value: '0', change: '0%', icon: CheckCircle, trend: 'up' },
    { title: 'Pending Amount', value: '₹0.00', change: '0%', icon: Clock, trend: 'down' },
  ]);

  useEffect(() => {
    const savedInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    setInvoices(savedInvoices);

    const totalRevenue = savedInvoices.reduce((acc, inv) => acc + (parseFloat(inv.amount) || 0), 0);
    const paidInvoices = savedInvoices.filter(inv => inv.status === 'Paid');
    const pendingAmount = savedInvoices
      .filter(inv => inv.status === 'Pending')
      .reduce((acc, inv) => acc + (parseFloat(inv.amount) || 0), 0);

    setStats([
      { title: 'Total Revenue', value: `₹${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, change: '+12%', icon: IndianRupee, trend: 'up' },
      { title: 'Total Invoices', value: savedInvoices.length.toString(), change: '+5%', icon: FileText, trend: 'up' },
      { title: 'Paid Invoices', value: paidInvoices.length.toString(), change: '+8%', icon: CheckCircle, trend: 'up' },
      { title: 'Pending Amount', value: `₹${pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, change: '-2%', icon: Clock, trend: 'down' },
    ]);
  }, []);

  const recentInvoices = invoices.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Here's what's happening with your business today.</p>
        </div>
        <Link 
          to="/invoices/create" 
          className="bg-brand-teal hover:bg-[#008E99] text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm font-medium w-full sm:w-auto"
        >
          <FileText className="w-5 h-5" />
          New Invoice
        </Link>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-brand-teal/10 dark:bg-brand-teal/20 rounded-full blur-2xl group-hover:bg-brand-teal/20 dark:group-hover:bg-brand-teal/30 transition-colors"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal dark:text-brand-teal rounded-xl">
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className={`flex items-center text-sm font-medium px-2 py-1 rounded-md ${
                  stat.trend === 'up' 
                    ? 'text-green-700 bg-green-50 dark:bg-green-900/30 dark:text-green-400' 
                    : 'text-red-700 bg-red-50 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                  {stat.change}
                </span>
              </div>
              
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{stat.title}</h3>
              <div className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Invoices list */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-teal" />
              Recent Invoices
            </h3>
            <Link to="/invoices" className="text-sm font-medium text-brand-teal hover:text-[#008E99] dark:text-brand-teal dark:hover:text-white">
              View all
            </Link>
          </div>
          
          <div className="flex-1 overflow-x-auto hidden md:block">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-gray-50/30 dark:bg-gray-900/30 text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Invoice ID</th>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                {recentInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-brand-teal dark:text-brand-teal">{inv.id}</td>
                    <td className="px-6 py-4 text-gray-900 dark:text-gray-100">{inv.client}</td>
                    <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">₹{(parseFloat(inv.amount) || 0).toFixed(2)}</td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{inv.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        inv.status === 'Paid' 
                          ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/50' 
                          : inv.status === 'Pending'
                          ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-900/50'
                          : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/50'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Mobile Card View for Recent Invoices */}
          <div className="md:hidden flex flex-col divide-y divide-gray-100 dark:divide-gray-700/50">
            {recentInvoices.map((inv) => (
              <div key={inv.id} className="p-4 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-medium text-brand-teal dark:text-brand-teal">{inv.id}</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{inv.client}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 dark:text-white">₹{(parseFloat(inv.amount) || 0).toFixed(2)}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{inv.date}</div>
                  </div>
                </div>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                    inv.status === 'Paid' 
                      ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/50' 
                      : inv.status === 'Pending'
                      ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-900/50'
                      : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/50'
                  }`}>
                    {inv.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions / Summary Card */}
        <div className="bg-gradient-brand rounded-2xl shadow-lg p-8 text-white relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Revenue Summary</h3>
            <p className="text-white/80 text-sm mb-8">Your earnings across all time</p>
            
            <div className="mb-8">
              <div className="text-sm font-medium text-white/70 mb-1">Total Collected</div>
              <div className="text-4xl font-extrabold tracking-tight">
                ₹{invoices
                  .filter(inv => inv.status === 'Paid')
                  .reduce((acc, inv) => acc + (parseFloat(inv.amount) || 0), 0)
                  .toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-md border border-white/20">
                <div className="text-sm text-white/70 mb-1">Outstanding (Pending)</div>
                <div className="text-xl font-bold">
                  ₹{invoices
                    .filter(inv => inv.status === 'Pending')
                    .reduce((acc, inv) => acc + (parseFloat(inv.amount) || 0), 0)
                    .toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-md border border-white/20">
                <div className="text-sm text-white/70 mb-1">Overdue (Unpaid)</div>
                <div className="text-xl font-bold text-red-200">
                  ₹{invoices
                    .filter(inv => inv.status === 'Unpaid' || inv.status === 'Overdue')
                    .reduce((acc, inv) => acc + (parseFloat(inv.amount) || 0), 0)
                    .toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          </div>
          
          <Link to="/invoices" className="mt-8 w-full py-3 bg-white text-brand-teal rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm relative z-10 text-center block">
            Manage Invoices
          </Link>
        </div>

      </div>
    </div>
  );
}
