import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  Check, 
  Copy, 
  ShieldCheck, 
  Coins, 
  CreditCard, 
  FileText,
  Key,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../../types';
import { useStore } from '../../context/StoreContext';

interface ReceiptModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, isOpen, onClose }) => {
  const { formatPrice, triggerDownload, showToast } = useStore();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isEmailSent, setIsEmailSent] = useState(false);

  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    showToast('Copied to clipboard!');
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleSendEmailReceipt = () => {
    setIsEmailSent(true);
    showToast(`Receipt sent to ${order.customerEmail}`);
    setTimeout(() => setIsEmailSent(false), 4000);
  };

  const handleDownloadReceiptText = () => {
    const receiptContent = `=======================================================
                    CYSTORE OFFICIAL RECEIPT
=======================================================
Invoice Number : ${order.orderNumber}
Date & Time    : ${order.date}
Status         : ${order.paymentStatus.toUpperCase()}
Customer Name  : ${order.customerName}
Customer Email : ${order.customerEmail}
Payment Method : ${order.paymentMethod.toUpperCase()}
${order.cryptoDetails ? `Crypto TX Hash : ${order.cryptoDetails.txHash}\nNetwork        : ${order.cryptoDetails.network}` : ''}
${order.affiliateCode ? `Referral Code  : ${order.affiliateCode}` : ''}

-------------------------------------------------------
ITEMS ORDERED
-------------------------------------------------------
${order.items.map((item, idx) => `
[${idx + 1}] ${item.productTitle}
    License      : ${item.licenseType.toUpperCase()}
    Price        : $${item.price.toFixed(2)}
    File Package : ${item.fileName} (${item.fileSize})
    ${item.licenseKey ? `License Key  : ${item.licenseKey}` : ''}
`).join('')}

-------------------------------------------------------
FINANCIAL SUMMARY
-------------------------------------------------------
Subtotal       : $${order.subtotal.toFixed(2)}
Discount       : -$${order.discountAmount.toFixed(2)} ${order.discountCode ? `(${order.discountCode})` : ''}
Tax / VAT (0%) : $0.00 (Digital delivery exempt)
TOTAL PAID     : $${order.totalAmount.toFixed(2)} USD

Download Token : ${order.downloadToken}
Token Expires  : ${order.downloadExpiresAt}
=======================================================
Support: billing@cystore.io | https://cystore.app
Thank you for building with cystore digital artifacts!
=======================================================`;

    triggerDownload(`Receipt-${order.orderNumber}.txt`, receiptContent, order.id);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white">
        <div className="fixed inset-0 print:hidden" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-white text-stone-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 flex flex-col max-h-[92vh] print:max-h-none print:shadow-none print:border-none print:rounded-none"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-stone-50/80 print:hidden">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-stone-900 text-amber-300 flex items-center justify-center font-bold text-xs font-mono">
                cy
              </div>
              <div>
                <h3 className="text-xs font-bold text-stone-900 font-mono uppercase tracking-wider">
                  Official Purchase Receipt
                </h3>
                <p className="text-[11px] text-stone-500 font-mono">Ref: {order.orderNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                title="Print or Save PDF"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-xs font-medium transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / PDF</span>
              </button>

              <button
                onClick={handleDownloadReceiptText}
                title="Download Receipt Text File"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-xs font-medium transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-amber-600" />
                <span className="hidden sm:inline">Export Receipt</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Receipt Paper Container */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 print:p-4 text-stone-800">
            
            {/* Top Brand & Metadata Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-stone-200">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-stone-900 text-white flex items-center justify-center font-extrabold text-sm font-display tracking-tight">
                    <span className="text-amber-400">cy</span>store
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-stone-950 font-display">cystore</h2>
                    <p className="text-[11px] text-stone-500 font-mono">Digital Goods & Software Vault</p>
                  </div>
                </div>
                <div className="mt-3 text-xs text-stone-500 space-y-0.5">
                  <p>cystore Global Merchant Ltd.</p>
                  <p>VAT ID: EU-CY99402148</p>
                  <p>billing@cystore.io • https://cystore.app</p>
                </div>
              </div>

              <div className="sm:text-right space-y-1">
                <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold uppercase tracking-wider">
                  ✓ Payment Confirmed
                </div>
                <p className="text-xs text-stone-400 font-mono">Invoice Ref: <strong className="text-stone-800 font-mono">{order.orderNumber}</strong></p>
                <p className="text-xs text-stone-500 font-mono">Issued: {order.date}</p>
                <p className="text-xs text-stone-500 font-mono capitalize">Gateway: {order.paymentMethod.replace('_', ' ')}</p>
              </div>
            </div>

            {/* Customer Bill-To Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-200/80 text-xs">
              <div>
                <span className="text-[10px] font-bold text-stone-400 font-mono uppercase tracking-wider block mb-1">
                  Billed To & Recipient
                </span>
                <p className="font-bold text-stone-900 text-sm">{order.customerName}</p>
                <p className="text-stone-600 font-mono mt-0.5">{order.customerEmail}</p>
                <div className="flex items-center gap-1.5 mt-2 text-stone-500 text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Licensed for verified commercial deployment</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-stone-400 font-mono uppercase tracking-wider block mb-1">
                  Payment Verification Details
                </span>
                {order.cryptoDetails ? (
                  <div className="space-y-1 font-mono text-[11px] text-stone-700">
                    <p>Asset: <strong className="text-amber-800">{order.cryptoDetails.cryptoAmount} {order.cryptoDetails.currency}</strong></p>
                    <p>Network: {order.cryptoDetails.network}</p>
                    <p className="truncate text-stone-500">TX: {order.cryptoDetails.txHash}</p>
                    <p className="text-emerald-700 font-semibold">Confirmations: 12/12 Verified on-chain</p>
                  </div>
                ) : (
                  <div className="space-y-1 font-mono text-[11px] text-stone-700">
                    <p>Method: Credit / Debit Card (Stripe PCI)</p>
                    <p>Status: Settled & Tokenized</p>
                    <p className="text-stone-500">Authorization: AUTH-STP-{order.id.slice(-6).toUpperCase()}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Line Items Table */}
            <div className="border border-stone-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-100 text-stone-600 uppercase font-mono border-b border-stone-200">
                  <tr>
                    <th className="px-4 py-3 font-bold">Item Description</th>
                    <th className="px-4 py-3 font-bold">License / Package</th>
                    <th className="px-4 py-3 font-bold text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {order.items.map((item, idx) => (
                    <tr key={idx} className="bg-white">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-stone-900">{item.productTitle}</p>
                        <p className="text-[11px] text-stone-500 font-mono">{item.fileName} ({item.fileSize})</p>
                        {item.licenseKey && (
                          <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-stone-100 border border-stone-200 font-mono text-[10px] text-stone-800">
                            <Key className="w-3 h-3 text-amber-600" />
                            <span>KEY: <strong>{item.licenseKey}</strong></span>
                            <button
                              onClick={() => handleCopy(item.licenseKey!, `key-${idx}`)}
                              className="text-stone-500 hover:text-stone-800 ml-1 cursor-pointer print:hidden"
                            >
                              {copiedKey === `key-${idx}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono capitalize">
                        <span className="px-2 py-0.5 rounded bg-stone-50 border border-stone-200 text-stone-700 font-semibold text-[10px]">
                          {item.licenseType}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-mono font-bold text-stone-900 text-right">
                        {formatPrice(item.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Financial Summary */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              <div className="text-xs text-stone-500 space-y-1 max-w-xs font-mono">
                <p>Download Token: <span className="text-stone-800">{order.downloadToken}</span></p>
                <p>Permanent Vault Access: 30-Day Auto Refresh</p>
              </div>

              <div className="w-full sm:w-64 space-y-2 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatPrice(order.subtotal)}</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({order.discountCode})</span>
                    <span className="font-mono">-{formatPrice(order.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-500">
                  <span>Taxes (Digital Goods 0%)</span>
                  <span className="font-mono">$0.00</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-stone-950 pt-2 border-t border-stone-200 font-display">
                  <span>Total Paid</span>
                  <span className="font-mono">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Footer Notice */}
            <div className="pt-4 border-t border-stone-200 text-[11px] text-stone-400 text-center space-y-1 font-mono">
              <p>Thank you for purchasing from cystore. All digital deliveries include free minor version upgrades.</p>
              <p>For support, licensing inquiries, or enterprise rights, contact support@cystore.io</p>
            </div>

          </div>

          {/* Bottom Action Footer */}
          <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <button
              onClick={handleSendEmailReceipt}
              className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-stone-100 border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
            >
              {isEmailSent ? <Check className="w-4 h-4 text-emerald-600" /> : <Mail className="w-4 h-4 text-stone-500" />}
              <span>{isEmailSent ? 'Receipt Resent!' : 'Email Copy to Customer'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadReceiptText}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-sm flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-amber-300" />
                <span>Save Invoice Receipt</span>
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
