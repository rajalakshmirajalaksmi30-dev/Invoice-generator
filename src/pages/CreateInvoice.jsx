import { useMemo, memo, useState, useEffect } from 'react';
import { useForm, useFieldArray, useWatch, Controller } from 'react-hook-form';
import { Plus, Trash2, Calendar as CalendarIcon, FileText, IndianRupee, Download, User, Mail, Building, Phone } from 'lucide-react';
import { format } from 'date-fns';
import { generateInvoicePDF } from '../lib/pdfGenerator';
import { sendInvoiceEmail } from '../lib/emailService';
import { useNavigate } from 'react-router-dom';

// Mini-component to display the amount for a row
const RowAmount = ({ index, control }) => {
  const q = useWatch({ control, name: `items.${index}.quantity` });
  const r = useWatch({ control, name: `items.${index}.rate` });
  
  const amount = useMemo(() => {
    const quantity = parseFloat(q) || 0;
    const rate = parseFloat(r) || 0;
    return quantity * rate;
  }, [q, r]);

  return <span>₹{amount.toFixed(2)}</span>;
};

// Isolated row component
const ItemRow = ({ index, control, register, remove }) => {
  return (
    <tr className="bg-white dark:bg-gray-800">
      <td className="px-4 py-2">
        <Controller
          name={`items.${index}.name`}
          control={control}
          render={({ field }) => (
            <input 
              {...field}
              placeholder="Description of service/product"
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-brand-teal transition-colors"
            />
          )}
        />
      </td>
      <td className="px-4 py-2">
        <Controller
          name={`items.${index}.quantity`}
          control={control}
          render={({ field }) => (
            <input 
              {...field}
              type="number" 
              step="any"
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-brand-teal transition-colors"
            />
          )}
        />
      </td>
      <td className="px-4 py-2">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
          <Controller
            name={`items.${index}.rate`}
            control={control}
            render={({ field }) => (
              <input 
                {...field}
                type="number" 
                step="any"
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 pl-7 pr-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-brand-teal transition-colors"
              />
            )}
          />
        </div>
      </td>
      <td className="px-4 py-2">
        <Controller
          name={`items.${index}.tax`}
          control={control}
          render={({ field }) => (
            <input 
              {...field}
              type="number" 
              step="any"
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-brand-teal transition-colors"
            />
          )}
        />
      </td>
      <td className="px-4 py-2 text-right font-medium text-gray-900 dark:text-white">
        <RowAmount index={index} control={control} />
      </td>
      <td className="px-4 py-2 text-center">
        <button 
          type="button" 
          onClick={() => remove(index)}
          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
};

// Isolated mobile card component
const ItemCard = ({ index, control, register, remove }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 space-y-4 relative">
      <button 
        type="button" 
        onClick={() => remove(index)}
        className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
      
      <div className="pr-10">
        <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Item Name</label>
        <Controller
          name={`items.${index}.name`}
          control={control}
          render={({ field }) => (
            <input 
              {...field}
              placeholder="Description"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
            />
          )}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Qty</label>
          <Controller
            name={`items.${index}.quantity`}
            control={control}
            render={({ field }) => (
              <input 
                {...field}
                type="number" 
                step="any"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
              />
            )}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Rate (₹)</label>
          <Controller
            name={`items.${index}.rate`}
            control={control}
            render={({ field }) => (
              <input 
                {...field}
                type="number" 
                step="any"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
              />
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 items-center">
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Tax (%)</label>
          <Controller
            name={`items.${index}.tax`}
            control={control}
            render={({ field }) => (
              <input 
                {...field}
                type="number" 
                step="any"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
              />
            )}
          />
        </div>
        <div className="text-right">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Amount</label>
          <div className="font-semibold text-lg text-gray-900 dark:text-white">
            <RowAmount index={index} control={control} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Totals component
function Totals({ control }) {
  const watchItems = useWatch({ control, name: "items" });

  const { subtotal, totalTax, grandTotal } = useMemo(() => {
    let newSubtotal = 0;
    let newTotalTax = 0;

    (watchItems || []).forEach(item => {
      const q = parseFloat(item.quantity) || 0;
      const r = parseFloat(item.rate) || 0;
      const t = parseFloat(item.tax) || 0;
      
      const itemSubtotal = q * r;
      const itemTax = itemSubtotal * (t / 100);
      
      newSubtotal += itemSubtotal;
      newTotalTax += itemTax;
    });

    return {
      subtotal: newSubtotal,
      totalTax: newTotalTax,
      grandTotal: newSubtotal + newTotalTax,
    };
  }, [watchItems]);

  return (
    <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 space-y-4">
      <div className="flex justify-between text-gray-600 dark:text-gray-400">
        <span className="text-sm">Subtotal</span>
        <span className="font-medium text-gray-900 dark:text-white">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>
      <div className="flex justify-between text-gray-600 dark:text-gray-400">
        <span className="text-sm">Tax Amount</span>
        <span className="font-medium text-gray-900 dark:text-white">₹{totalTax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>
      <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <span className="text-lg font-bold text-gray-900 dark:text-white">Total Amount</span>
        <span className="text-2xl font-bold text-brand-teal dark:text-brand-teal">₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
      </div>
    </div>
  );
}

export default function CreateInvoice() {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedClients = JSON.parse(localStorage.getItem('fluxinvoice_clients') || '[]');
    setClients(savedClients);
  }, []);

  const { register, control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      invoiceNumber: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      date: format(new Date(), 'yyyy-MM-dd'),
      dueDate: format(new Date(new Date().setDate(new Date().getDate() + 15)), 'yyyy-MM-dd'),
      clientId: '',
      items: [{ name: '', quantity: 1, rate: 0, tax: 0 }],
      notes: '',
      terms: 'Payment is due within 15 days.',
      taxType: 'GST',
    }
  });

  const selectedClientId = useWatch({ control, name: "clientId" });
  const selectedClient = useMemo(() => {
    return clients.find(c => String(c.id) === String(selectedClientId));
  }, [selectedClientId, clients]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const onSubmit = async (data, shouldSend = false) => {
    try {
      setIsSubmitting(true);
      console.log("Submitting form data:", data, "Should send email:", shouldSend);
      
      let subtotal = 0;
      let totalTax = 0;
      (data.items || []).forEach(item => {
        const q = parseFloat(item.quantity) || 0;
        const r = parseFloat(item.rate) || 0;
        const t = parseFloat(item.tax) || 0;
        subtotal += q * r;
        totalTax += (q * r) * (t / 100);
      });

      const selectedClient = clients.find(c => String(c.id) === String(data.clientId));
      const finalData = {
        ...data,
        id: data.invoiceNumber,
        amount: subtotal + totalTax,
        client: selectedClient?.company || "Unknown Client",
        clientName: selectedClient?.name || "",
        clientEmail: selectedClient?.email || "",
        clientAddress: `${selectedClient?.company}\n${selectedClient?.email}`,
        subtotal,
        totalTax,
        grandTotal: subtotal + totalTax,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };

      // 1. Generate PDF
      const pdfResult = generateInvoicePDF(finalData);
      
      // 2. Persist to localStorage
      const existingInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
      existingInvoices.unshift(finalData);
      localStorage.setItem('invoices', JSON.stringify(existingInvoices));

      // 3. Send Email if requested
      if (shouldSend) {
        if (!finalData.clientEmail) {
          alert('Client email is missing. Invoice saved but not sent.');
        } else {
          try {
            await sendInvoiceEmail(finalData, pdfResult.blob, pdfResult.fileName);
            alert('Invoice saved and sent to ' + finalData.clientEmail);
          } catch (emailError) {
            console.error("Email sending failed:", emailError);
            alert('Invoice saved but failed to send email. Please check your EmailJS configuration.');
          }
        }
      } else {
        alert('Invoice generated and saved successfully!');
      }
      
      navigate('/invoices');
    } catch (error) {
      console.error("Error processing invoice:", error);
      alert('Failed to process invoice. Check console for details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onFormError = (err) => {
    console.error("Form validation errors:", err);
    alert("Please fix the errors in the form before submitting.");
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Create Invoice</h2>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button 
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit((data) => onSubmit(data, false), onFormError)}
            className="flex-1 sm:flex-none justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
          <button 
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit((data) => onSubmit(data, true), onFormError)}
            className="flex-1 sm:flex-none bg-brand-teal hover:bg-brand-teal text-white px-6 py-2 rounded-lg transition-colors font-medium shadow-sm whitespace-nowrap text-center disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Save & Send'}
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <form className="p-4 sm:p-8 space-y-6 sm:space-y-8" onSubmit={(e) => e.preventDefault()}>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-gray-100 dark:border-gray-700">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Client</label>
                <select 
                  {...register("clientId", { required: "Please select a client" })} 
                  className={`w-full rounded-lg border bg-white dark:bg-gray-900 px-4 py-2.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal ${errors.clientId ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
                >
                  <option value="">Select a client...</option>
                  {clients.map(client => (
                    <option key={client.id} value={client.id}>
                      {client.name} ({client.company})
                    </option>
                  ))}
                </select>
                {errors.clientId && <p className="mt-1 text-xs text-red-500">{errors.clientId.message}</p>}
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-700 min-h-[140px] flex flex-col justify-center">
                {selectedClient ? (
                  <div className="space-y-3 animation-fade-in">
                    <div className="flex items-center gap-3 text-gray-900 dark:text-white font-semibold">
                      <div className="w-8 h-8 rounded-full bg-brand-teal/10 dark:bg-brand-teal/20 flex items-center justify-center text-brand-teal">
                        <User className="w-4 h-4" />
                      </div>
                      {selectedClient.name}
                    </div>
                    <div className="space-y-1 ml-11">
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <Building className="w-3.5 h-3.5" />
                        {selectedClient.company}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <Mail className="w-3.5 h-3.5" />
                        {selectedClient.email}
                      </div>
                      {selectedClient.phone && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <Phone className="w-3.5 h-3.5" />
                          {selectedClient.phone}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-2 text-gray-400">
                      <User className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Client details will appear here once selected.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Invoice Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FileText className="h-4 w-4 text-gray-400" />
                    </div>
                    <input 
                      type="text" 
                      {...register("invoiceNumber", { required: true })} 
                      className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                    </div>
                    <input 
                      type="date" 
                      {...register("date", { required: true })} 
                      className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                    </div>
                    <input 
                      type="date" 
                      {...register("dueDate", { required: true })} 
                      className="w-full pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Itemized Details</h3>
            
            <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
              <table className="w-full text-sm text-left min-w-[700px]">
                <thead className="bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3">Item Name</th>
                    <th className="px-4 py-3 w-24">Qty</th>
                    <th className="px-4 py-3 w-32">Rate</th>
                    <th className="px-4 py-3 w-28">Tax (%)</th>
                    <th className="px-4 py-3 w-32 text-right">Amount</th>
                    <th className="px-4 py-3 w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {fields.map((item, index) => (
                    <ItemRow
                      key={item.id}
                      index={index}
                      control={control}
                      register={register}
                      remove={remove}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden space-y-4">
              {fields.map((item, index) => (
                <ItemCard
                  key={item.id}
                  index={index}
                  control={control}
                  register={register}
                  remove={remove}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => append({ name: '', quantity: 1, rate: 0, tax: 0 })}
              className="mt-4 flex items-center text-sm font-medium text-brand-teal dark:text-brand-teal hover:text-brand-teal dark:hover:text-brand-teal"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Item
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-100 dark:border-gray-700">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes to Client</label>
                <textarea 
                  {...register("notes")} 
                  rows={3}
                  placeholder="Thank you for your business!"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Terms & Conditions</label>
                <textarea 
                  {...register("terms")} 
                  rows={2}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-4 py-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-teal focus:border-brand-teal resize-none text-sm text-gray-500"
                />
              </div>
            </div>

            <Totals control={control} />
          </div>

        </form>
      </div>
    </div>
  );
}
