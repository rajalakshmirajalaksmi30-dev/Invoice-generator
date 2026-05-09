import { useState, useEffect } from 'react';
import { Save, Building, MapPin, Phone, Mail, FileText, Percent, CheckCircle } from 'lucide-react';

const DEFAULT_COMPANY = {
  companyName: '',
  email: '',
  phone: '',
  address: '',
  logo: null,
};

const DEFAULT_TAX = {
  taxId: '',
  taxRate: '',
  taxLabel: '',
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState('company');
  const [saveStatus, setSaveStatus] = useState(''); // '', 'saving', 'saved'

  // Company Details state
  const [company, setCompany] = useState(() => {
    const saved = localStorage.getItem('fluxinvoice_company');
    return saved ? JSON.parse(saved) : DEFAULT_COMPANY;
  });

  // Tax Configuration state
  const [tax, setTax] = useState(() => {
    const saved = localStorage.getItem('fluxinvoice_tax');
    return saved ? JSON.parse(saved) : DEFAULT_TAX;
  });

  const handleCompanyChange = (field, value) => {
    setCompany(prev => ({ ...prev, [field]: value }));
  };

  const handleTaxChange = (field, value) => {
    setTax(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setSaveStatus('saving');

    // Save to localStorage
    if (activeTab === 'company') {
      localStorage.setItem('fluxinvoice_company', JSON.stringify(company));
    } else if (activeTab === 'tax') {
      localStorage.setItem('fluxinvoice_tax', JSON.stringify(tax));
    }

    // Show success feedback
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 2000);
    }, 500);
  };

  const SaveButton = () => (
    <button
      onClick={handleSave}
      disabled={saveStatus === 'saving'}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm transition-all duration-300 font-medium text-sm ${
        saveStatus === 'saved'
          ? 'bg-green-500 text-white'
          : saveStatus === 'saving'
          ? 'bg-brand-teal/70 text-white cursor-wait'
          : 'bg-brand-teal text-white hover:bg-[#E56020]'
      }`}
    >
      {saveStatus === 'saved' ? (
        <>
          <CheckCircle className="w-4 h-4" /> Saved!
        </>
      ) : saveStatus === 'saving' ? (
        <>
          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Saving...
        </>
      ) : (
        <>
          <Save className="w-4 h-4" /> Save Changes
        </>
      )}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">Settings</h2>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 p-6">
          <nav className="space-y-1">
            {[
              { id: 'company', name: 'Company Details', icon: Building },
              { id: 'tax', name: 'Tax Configuration', icon: Percent },
              { id: 'templates', name: 'Invoice Templates', icon: FileText },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSaveStatus(''); }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-gray-700 text-brand-teal dark:text-brand-teal shadow-sm border border-gray-200 dark:border-gray-600'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-8">
          {activeTab === 'company' && (
            <div className="space-y-6 animation-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Company Profile</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Update your company details and branding.</p>
                </div>
                <SaveButton />
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Company Logo</label>
                  <div className="mt-1 flex items-center space-x-4">
                    <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                      <Building className="w-8 h-8 text-gray-400" />
                    </div>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      Upload Logo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Building className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        value={company.companyName}
                        onChange={(e) => handleCompanyChange('companyName', e.target.value)}
                        className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                        placeholder="Acme Inc."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        value={company.email}
                        onChange={(e) => handleCompanyChange('email', e.target.value)}
                        className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                        placeholder="billing@acme.com"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      value={company.phone}
                      onChange={(e) => handleCompanyChange('phone', e.target.value)}
                      className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Address</label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MapPin className="h-4 w-4 text-gray-400" />
                    </div>
                    <textarea
                      rows={3}
                      value={company.address}
                      onChange={(e) => handleCompanyChange('address', e.target.value)}
                      className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal resize-none"
                      placeholder="123 Business Street..."
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tax' && (
            <div className="space-y-6 animation-fade-in">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Tax Configuration</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Manage tax rates and default settings.</p>
                </div>
                <SaveButton />
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tax ID / GST Number</label>
                  <input
                    type="text"
                    value={tax.taxId}
                    onChange={(e) => handleTaxChange('taxId', e.target.value)}
                    className="w-full md:w-1/2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                    placeholder="GST123456789"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Default Tax Rate (%)</label>
                  <input
                    type="number"
                    value={tax.taxRate}
                    onChange={(e) => handleTaxChange('taxRate', e.target.value)}
                    className="w-full md:w-1/4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                    placeholder="18"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tax Label (e.g., GST, VAT)</label>
                  <input
                    type="text"
                    value={tax.taxLabel}
                    onChange={(e) => handleTaxChange('taxLabel', e.target.value)}
                    className="w-full md:w-1/2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                    placeholder="GST"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'templates' && (
            <div className="space-y-6 animation-fade-in text-center py-12">
              <FileText className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Premium Templates</h3>
              <p className="text-gray-500 dark:text-gray-400">Custom invoice templates are coming in the next update.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
