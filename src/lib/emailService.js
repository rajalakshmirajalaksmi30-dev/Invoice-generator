import emailjs from '@emailjs/browser';

/**
 * Sends an invoice email using EmailJS
 * @param {Object} invoiceData - The invoice details
 * @param {Blob} pdfBlob - The generated PDF blob
 * @param {string} fileName - The filename for the PDF
 */
export const sendInvoiceEmail = async (invoiceData, pdfBlob, fileName) => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.error("EmailJS credentials missing. Please check your .env.local file.");
    throw new Error("Email configuration missing. Please set up EmailJS environment variables.");
  }

  // Convert Blob to Base64 for the attachment
  const reader = new FileReader();
  
  const base64promise = new Promise((resolve, reject) => {
    reader.onload = () => resolve(reader.result.split(',')[1]); // Get only the base64 part
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(pdfBlob);
  });

  const base64data = await base64promise;

  const templateParams = {
    to_name: invoiceData.clientName || invoiceData.client || "Valued Client",
    to_email: invoiceData.clientEmail,
    invoice_number: invoiceData.invoiceNumber,
    grand_total: `₹${invoiceData.grandTotal.toLocaleString('en-IN')}`,
    message: invoiceData.notes || "Please find your invoice attached.",
    content: base64data, // This key should match the attachment field in your EmailJS template
    file_name: fileName,
  };

  try {
    const result = await emailjs.send(serviceId, templateId, templateParams, publicKey);
    console.log("Email sent successfully:", result.text);
    return result;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
};
