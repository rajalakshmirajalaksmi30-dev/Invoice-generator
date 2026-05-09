import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Tag, Percent } from 'lucide-react';

export default function Products() {
  const [products] = useState([
    { id: 1, name: 'Web Design Package', description: 'Complete custom website design with 5 pages', price: 1500, tax: 18 },
    { id: 2, name: 'SEO Optimization', description: 'Monthly SEO and content strategy', price: 500, tax: 18 },
    { id: 3, name: 'Hosting (Annual)', description: 'Premium cloud hosting with daily backups', price: 240, tax: 18 },
  ]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Products & Services</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your catalog for quick invoicing.</p>
        </div>
        <button className="bg-brand-teal hover:bg-brand-teal text-white px-4 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm font-medium w-full sm:w-auto">
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search products by name..." 
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-teal text-gray-900 dark:text-white"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-gray-50/30 dark:bg-gray-900/30">
          {products.map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow group relative">
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-gray-400 hover:text-brand-teal dark:hover:text-brand-teal rounded-lg bg-gray-50 hover:bg-indigo-50 dark:bg-gray-700 dark:hover:bg-brand-teal/30 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg bg-gray-50 hover:bg-red-50 dark:bg-gray-700 dark:hover:bg-red-900/30 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-start mb-4">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-brand-teal/30 text-brand-teal dark:text-brand-teal mr-4">
                  <Tag className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white pr-12">{product.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{product.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2.5 py-1 rounded-md">
                  <Percent className="w-3.5 h-3.5 mr-1" />
                  Tax: {product.tax}%
                </div>
              </div>
            </div>
          ))}

          {/* Add New Card */}
          <button className="bg-gray-50 dark:bg-gray-800/50 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 p-5 hover:border-brand-teal dark:hover:border-brand-teal transition-colors flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 hover:text-brand-teal dark:hover:text-brand-teal min-h-[180px]">
            <Plus className="w-8 h-8 mb-2" />
            <span className="font-medium">Add New Product</span>
          </button>
        </div>
      </div>
    </div>
  );
}
