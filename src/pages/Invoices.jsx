import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, MoreVertical, Download, Printer, Send, CheckCircle, FileText, Eye, X } from 'lucide-react';
import { generateInvoicePDF } from '../lib/pdfGenerator';

export default function Invoices() {
  const [activeTab, setActiveTab] = useState('all');
  const [invoices, setInvoices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewInvoice, setViewInvoice] = useState(null);
  
  useEffect(() => {
    // Load invoices from localStorage
    const savedInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    
    // If no invoices exist, use some default sample data
    if (savedInvoices.length === 0) {
      const sampleData = [
        { id: 'INV-2023-001', client: 'Acme Corp', amount: 1500.00, status: 'Paid', date: '2023-10-24', dueDate: '2023-11-08' },
        { id: 'INV-2023-002', client: 'Stark Industries', amount: 4500.00, status: 'Pending', date: '2023-10-22', dueDate: '2023-11-06' },
        { id: 'INV-2023-003', client: 'Wayne Enterprises', amount: 850.00, status: 'Overdue', date: '2023-10-15', dueDate: '2023-10-30' },
      ];
      setInvoices(sampleData);
      localStorage.setItem('invoices', JSON.stringify(sampleData));
    } else {
      setInvoices(savedInvoices);
    }
    setIsLoading(false);
  }, []);

  const filteredInvoices = invoices.filter(inv => {
    if (activeTab === 'all') return true;
    if (activeTab === 'paid') return inv.status === 'Paid';
    if (activeTab === 'pending') return inv.status === 'Pending';
    if (activeTab === 'overdue') return inv.status === 'Overdue';
    return true;
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      const updated = invoices.filter(inv => inv.id !== id);
      setInvoices(updated);
      localStorage.setItem('invoices', JSON.stringify(updated));
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Invoices</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and track your invoices.</p>
        </div>
        <Link 
          to="/invoices/create" 
          className="bg-brand-teal hover:bg-brand-teal text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm font-medium w-full sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Create Invoice
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Tabs */}
            <div className="flex space-x-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl max-w-fit">
              {['all', 'paid', 'pending', 'overdue'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                    activeTab === tab
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search invoices..." 
                  className="w-full sm:w-64 pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-teal text-sm text-gray-900 dark:text-white"
                />
              </div>
              <button className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>

          </div>
        </div>
        
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-gray-50/30 dark:bg-gray-900/30 text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Invoice Number</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Date / Due</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-brand-teal">
                      {inv.id}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-gray-100 font-medium">
                    {inv.client}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900 dark:text-white text-sm">{inv.date}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">Due: {inv.dueDate}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-bold">
                    ₹{parseFloat(inv.amount).toFixed(2)}
                  </td>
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
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        className="p-2 text-gray-400 hover:text-brand-teal dark:hover:text-brand-teal rounded-lg hover:bg-brand-teal-50 dark:hover:bg-brand-teal/30 transition-colors" 
                        title="View Invoice"
                        onClick={() => setViewInvoice(inv)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-2 text-gray-400 hover:text-brand-teal dark:hover:text-brand-teal rounded-lg hover:bg-brand-teal-50 dark:hover:bg-brand-teal/30 transition-colors" 
                        title="Download PDF"
                        onClick={() => generateInvoicePDF(inv)}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors" title="Delete" onClick={() => handleDelete(inv.id)}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden flex flex-col divide-y divide-gray-100 dark:divide-gray-700/50">
          {filteredInvoices.map((inv) => (
            <div key={inv.id} className="p-4 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-brand-teal">{inv.id}</div>
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 mt-1">{inv.client}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900 dark:text-white">₹{parseFloat(inv.amount).toFixed(2)}</div>
                  <span className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-full text-xs font-medium border ${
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
              <div className="flex justify-between items-end mt-3">
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Date: {inv.date}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Due: {inv.dueDate}</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    className="p-1.5 text-gray-400 hover:text-brand-teal bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors" 
                    title="View Invoice"
                    onClick={() => setViewInvoice(inv)}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-1.5 text-gray-400 hover:text-brand-teal bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors" 
                    title="Download PDF"
                    onClick={() => generateInvoicePDF(inv)}
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-red-600 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors" onClick={() => handleDelete(inv.id)}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-gray-900 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {!isLoading && filteredInvoices.length === 0 && (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No invoices found</h3>
            <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or create a new invoice.</p>
          </div>
        )}
      </div>

      {/* View Invoice Modal */}
      {viewInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setViewInvoice(null)}></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-3xl max-h-[90vh] flex flex-col animation-fade-in overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  Invoice <span className="text-brand-teal">#{viewInvoice.id || viewInvoice.invoiceNumber}</span>
                </h3>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                  viewInvoice.status === 'Paid' 
                    ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/50' 
                    : viewInvoice.status === 'Pending'
                    ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-900/50'
                    : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/50'
                }`}>
                  {viewInvoice.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => generateInvoicePDF(viewInvoice)}
                  className="p-2 text-gray-500 hover:text-brand-teal hover:bg-brand-teal/10 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm font-medium">Download</span>
                </button>
                <button 
                  onClick={() => setViewInvoice(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 bg-white dark:bg-gray-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Billed To</h4>
                  <div className="text-gray-900 dark:text-white font-medium">{viewInvoice.client}</div>
                  {viewInvoice.clientAddress && (
                    <div className="text-gray-600 dark:text-gray-400 text-sm whitespace-pre-line mt-1">
                      {viewInvoice.clientAddress}
                    </div>
                  )}
                </div>
                <div className="sm:text-right">
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Date of Issue</h4>
                    <div className="text-gray-900 dark:text-white font-medium">{viewInvoice.date}</div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Due Date</h4>
                    <div className="text-gray-900 dark:text-white font-medium">{viewInvoice.dueDate}</div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden mb-8">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-600 dark:text-gray-400">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Description</th>
                      <th className="px-4 py-3 font-semibold text-center w-24">Qty</th>
                      <th className="px-4 py-3 font-semibold text-right w-32">Rate</th>
                      <th className="px-4 py-3 font-semibold text-right w-32">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {viewInvoice.items && viewInvoice.items.length > 0 ? (
                      viewInvoice.items.map((item, idx) => {
                        const q = parseFloat(item.quantity) || 0;
                        const r = parseFloat(item.rate) || 0;
                        const amount = q * r;
                        return (
                          <tr key={idx} className="bg-white dark:bg-gray-800">
                            <td className="px-4 py-3 text-gray-900 dark:text-white">{item.name || 'Item'}</td>
                            <td className="px-4 py-3 text-center text-gray-600 dark:text-gray-400">{q}</td>
                            <td className="px-4 py-3 text-right text-gray-600 dark:text-gray-400">₹{r.toFixed(2)}</td>
                            <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-white">₹{amount.toFixed(2)}</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr className="bg-white dark:bg-gray-800">
                        <td className="px-4 py-3 text-gray-900 dark:text-white">Sample Item</td>
                        <td className="px-4 py-3 text-center text-gray-600 dark:text-gray-400">1</td>
                        <td className="px-4 py-3 text-right text-gray-600 dark:text-gray-400">₹{parseFloat(viewInvoice.amount).toFixed(2)}</td>
                        <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-white">₹{parseFloat(viewInvoice.amount).toFixed(2)}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end mb-8">
                <div className="w-full sm:w-1/2 lg:w-1/3 space-y-3">
                  {viewInvoice.subtotal !== undefined && (
                    <div className="flex justify-between text-gray-600 dark:text-gray-400 text-sm">
                      <span>Subtotal</span>
                      <span>₹{parseFloat(viewInvoice.subtotal).toFixed(2)}</span>
                    </div>
                  )}
                  {viewInvoice.totalTax !== undefined && (
                    <div className="flex justify-between text-gray-600 dark:text-gray-400 text-sm">
                      <span>Tax</span>
                      <span>₹{parseFloat(viewInvoice.totalTax).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                    <span className="font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-xl font-bold text-brand-teal">
                      ₹{parseFloat(viewInvoice.grandTotal || viewInvoice.amount).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes & Terms */}
              {(viewInvoice.notes || viewInvoice.terms) && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
                  {viewInvoice.notes && (
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Notes</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line">{viewInvoice.notes}</p>
                    </div>
                  )}
                  {viewInvoice.terms && (
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Terms & Conditions</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line">{viewInvoice.terms}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50 flex justify-end">
              <button 
                onClick={() => setViewInvoice(null)}
                className="px-5 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper icons that were missing in import
const Trash2 = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
);
