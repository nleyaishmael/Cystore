import React, { useState, useRef } from 'react';
import { 
  ShieldCheck, 
  Download, 
  Key, 
  Copy, 
  Check, 
  Receipt, 
  Gift, 
  Sparkles, 
  Share2, 
  Printer,
  UploadCloud,
  FileText,
  Trash2,
  HardDrive,
  CheckCircle2,
  FileUp,
  FolderOpen
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../../types';
import { ReceiptModal } from '../common/ReceiptModal';

export const CustomerVault: React.FC = () => {
  const { 
    orders, 
    triggerDownload, 
    formatPrice, 
    setViewMode, 
    showToast,
    affiliates,
    addAffiliate
  } = useStore();

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeVaultTab, setActiveVaultTab] = useState<'downloads' | 'affiliate' | 'upload'>('downloads');
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);

  // Customer affiliate generator form
  const [partnerName, setPartnerName] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerCode, setPartnerCode] = useState('');
  const [payoutAddress, setPayoutAddress] = useState('');

  // Device File Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{
    id: string;
    name: string;
    size: string;
    type: string;
    timestamp: string;
    dataUrl?: string;
  }>>([
    {
      id: 'local-f1',
      name: 'my-custom-saas-env-config.zip',
      size: '2.4 MB',
      type: 'application/zip',
      timestamp: '2 hours ago'
    }
  ]);
  const [isDragging, setIsDragging] = useState(false);

  const handleCopy = (text: string, id: string, msg: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    showToast(msg);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleCreateAffiliate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName || !partnerEmail || !partnerCode) {
      showToast('Please provide your name, email, and referral slug code.', 'warning');
      return;
    }

    addAffiliate({
      code: partnerCode.toUpperCase().replace(/[^A-Z0-9]/g, ''),
      name: partnerName,
      email: partnerEmail,
      commissionRate: 25,
      payoutAddress: payoutAddress || 'crypto_usdc_default'
    });

    setPartnerName('');
    setPartnerEmail('');
    setPartnerCode('');
    setPayoutAddress('');
  };

  // Device File Upload Handlers
  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const newFiles = Array.from(files).map((file) => {
      const sizeInMb = (file.size / (1024 * 1024)).toFixed(2);
      const sizeFormatted = file.size > 1024 * 1024 ? `${sizeInMb} MB` : `${(file.size / 1024).toFixed(1)} KB`;

      return {
        id: `device-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        name: file.name,
        size: sizeFormatted,
        type: file.type || 'application/octet-stream',
        timestamp: 'Just now'
      };
    });

    setUploadedFiles((prev) => [...newFiles, ...prev]);
    showToast(`Successfully uploaded ${files.length} file(s) from your device!`);
  };

  const removeUploadedFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
    showToast('File removed from local vault stash.');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-6xl mx-auto"
    >
      {/* Vault Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold font-mono">
              Encrypted cystore Vault
            </span>
            <span className="text-xs text-stone-400 font-mono">Permanent Access</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-stone-50">
            My Digital Library & Vault
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Download purchased goods, view official receipts, upload device files, and track partner earnings.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap items-center bg-stone-800 p-1 rounded-2xl border border-stone-700 gap-1">
          <button
            onClick={() => setActiveVaultTab('downloads')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeVaultTab === 'downloads'
                ? 'bg-amber-400 text-stone-950 font-extrabold shadow-sm'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            My Downloads ({orders.reduce((sum, o) => sum + o.items.length, 0)})
          </button>
          <button
            onClick={() => setActiveVaultTab('upload')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeVaultTab === 'upload'
                ? 'bg-amber-400 text-stone-950 font-extrabold shadow-sm'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            <FileUp className="w-3.5 h-3.5" />
            <span>Upload From Device</span>
          </button>
          <button
            onClick={() => setActiveVaultTab('affiliate')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeVaultTab === 'affiliate'
                ? 'bg-amber-400 text-stone-950 font-extrabold shadow-sm'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            Affiliates (25%)
          </button>
        </div>
      </div>

      {/* TAB 1: DOWNLOADS & PURCHASED ASSETS */}
      {activeVaultTab === 'downloads' && (
        <div className="space-y-6">
          {orders.length > 0 ? (
            orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6"
              >
                {/* Order Top meta */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-stone-900 font-mono">{order.orderNumber}</h4>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                        order.paymentStatus === 'completed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Purchased on {order.date} • Paid via {order.paymentMethod.replace('_', ' ').toUpperCase()} ({formatPrice(order.totalAmount)})
                    </p>
                  </div>

                  {/* Receipt & Token Info */}
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-stone-500">Downloads: <strong>{order.totalDownloadsUsed}</strong></span>
                    
                    {/* View & Print Official Receipt */}
                    <button
                      onClick={() => setSelectedReceiptOrder(order)}
                      className="flex items-center gap-1.5 text-stone-900 hover:text-stone-950 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-xs font-bold cursor-pointer transition-colors shadow-2xs"
                    >
                      <Receipt className="w-3.5 h-3.5 text-amber-700" />
                      <span>Official Receipt</span>
                    </button>
                  </div>
                </div>

                {/* Items in this order */}
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-stone-50 border border-stone-200/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={item.coverImage}
                          alt={item.productTitle}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-xl object-cover border border-stone-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <h5 className="text-sm font-bold text-stone-900 leading-snug truncate">
                            {item.productTitle}
                          </h5>
                          <div className="flex items-center gap-2 mt-1 text-xs text-stone-500 font-mono">
                            <span className="px-1.5 py-0.2 rounded bg-white border border-stone-200 text-stone-700 font-bold uppercase text-[10px]">
                              {item.licenseType}
                            </span>
                            <span>{item.fileName}</span>
                            <span>•</span>
                            <span>{item.fileSize}</span>
                          </div>
                        </div>
                      </div>

                      {/* License Key & Download Action */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
                        {item.licenseKey && (
                          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs font-mono">
                            <Key className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span className="font-bold text-stone-800">{item.licenseKey}</span>
                            <button
                              onClick={() => handleCopy(item.licenseKey!, `${order.id}-${idx}`, 'License key copied!')}
                              className="text-stone-400 hover:text-stone-700 cursor-pointer p-0.5"
                            >
                              {copiedKey === `${order.id}-${idx}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        )}

                        <button
                          onClick={() => triggerDownload(item.fileName, `Sample package bundle content for ${item.productTitle}.\nVersion: 2026.4\nCustomer: ${order.customerEmail}\nOrder: ${order.orderNumber}\nLicensed to: ${order.customerName}`, order.id)}
                          className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm shrink-0"
                        >
                          <Download className="w-3.5 h-3.5 text-amber-300" />
                          <span>Download Asset</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 p-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 font-display">No digital goods in your vault yet</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Once you purchase an eBook, UI template, or SaaS boilerplate, your downloads, license keys, and official receipts will appear here instantly.
              </p>
              <button
                onClick={() => setViewMode('store')}
                className="px-5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Browse Storefront Catalog
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DEVICE FILE UPLOAD */}
      {activeVaultTab === 'upload' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Upload Dropzone */}
          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-stone-900 font-display flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-amber-600" />
                <span>Upload Files From Your Device</span>
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Upload your digital source codes, customized assets, or personal backup packages into your secure cystore Vault.
              </p>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => handleFileUpload(e.target.files)}
            />

            {/* Drag & Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFileUpload(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`p-10 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                isDragging 
                  ? 'border-amber-500 bg-amber-50/50 scale-[1.01]' 
                  : 'border-stone-300 hover:border-stone-400 bg-stone-50/50 hover:bg-stone-50'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-stone-900 text-amber-300 flex items-center justify-center mb-3 shadow-md">
                <UploadCloud className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-bold text-stone-900 font-display">
                Click to browse files or drag & drop here
              </h4>
              <p className="text-xs text-stone-500 mt-1 max-w-sm">
                Supports ZIP, PDF, EPUB, JSON, Figma, MP4, and code archives up to 500MB per file
              </p>
              <div className="mt-4 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm">
                Select Files From Device
              </div>
            </div>

            {/* Uploaded Files Table / List */}
            <div className="space-y-3 pt-4 border-t border-stone-100">
              <h4 className="text-xs font-bold text-stone-800 uppercase font-mono flex items-center justify-between">
                <span>Staged Device Files ({uploadedFiles.length})</span>
                <span className="text-stone-400 text-[11px] font-normal">Encrypted in browser session storage</span>
              </h4>

              {uploadedFiles.length > 0 ? (
                <div className="space-y-2.5">
                  {uploadedFiles.map((file) => (
                    <div 
                      key={file.id} 
                      className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/90 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-stone-700 shrink-0">
                          <FileText className="w-4 h-4 text-amber-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-stone-900 truncate">{file.name}</p>
                          <p className="text-[11px] text-stone-500 font-mono">
                            {file.size} • {file.type} • {file.timestamp}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => triggerDownload(file.name, `Content for uploaded file ${file.name}`)}
                          className="p-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 cursor-pointer transition-colors"
                          title="Download"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeUploadedFile(file.id)}
                          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 cursor-pointer transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500 text-center py-6">No device files staged yet. Upload a file above.</p>
              )}
            </div>

          </div>
        </motion.div>
      )}

      {/* TAB 3: AFFILIATE & MARKETING PARTNER HUB */}
      {activeVaultTab === 'affiliate' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Affiliate Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <p className="text-xs text-stone-400 font-mono uppercase">Commission Tier</p>
              <p className="text-2xl font-extrabold text-stone-900 font-display">25% Per Sale</p>
              <p className="text-[11px] text-emerald-600">Recurring on all cystore products</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <p className="text-xs text-stone-400 font-mono uppercase">Payout Window</p>
              <p className="text-2xl font-extrabold text-stone-900 font-display">Weekly Instant</p>
              <p className="text-[11px] text-stone-500">Stripe Direct or Crypto (USDC / SOL / ETH)</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <p className="text-xs text-stone-400 font-mono uppercase">Cookie Attribution</p>
              <p className="text-2xl font-extrabold text-stone-900 font-display">60 Days</p>
              <p className="text-[11px] text-stone-500">First-touch and last-touch tracking</p>
            </div>
          </div>

          {/* Active Affiliate Codes List */}
          <div className="p-6 rounded-3xl bg-white border border-stone-200 space-y-4 shadow-sm">
            <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
              <Share2 className="w-4 h-4 text-amber-600" />
              <span>Your Active Partner Links & Stats</span>
            </h4>

            <div className="space-y-3">
              {affiliates.map((aff) => {
                const shareableLink = `${window.location.origin}/?ref=${aff.code}`;
                return (
                  <div key={aff.id} className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-stone-900 text-sm">{aff.name}</span>
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-[10px] font-bold">
                            ref={aff.code}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 mt-0.5">{aff.email} • {aff.commissionRate}% commission</p>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-mono">
                        <div>
                          <span className="text-stone-400">Clicks: </span>
                          <strong className="text-stone-800">{aff.totalClicks}</strong>
                        </div>
                        <div>
                          <span className="text-stone-400">Sales: </span>
                          <strong className="text-emerald-700">{aff.conversions}</strong>
                        </div>
                        <div>
                          <span className="text-stone-400">Earned: </span>
                          <strong className="text-stone-900">${aff.totalCommissionEarned.toFixed(2)}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Copy Link input */}
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={shareableLink}
                        className="flex-1 px-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs font-mono text-stone-700"
                      />
                      <button
                        onClick={() => handleCopy(shareableLink, aff.id, `Copied referral link for ${aff.code}!`)}
                        className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {copiedKey === aff.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>Copy Referral Link</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Join / Create Partner Link Form */}
          <form onSubmit={handleCreateAffiliate} className="p-6 rounded-3xl bg-stone-100 border border-stone-200 space-y-4">
            <h4 className="text-sm font-bold text-stone-900 font-display">Generate a New Partner Referral Link</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Partner / Brand Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Indie Hackers Daily"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Contact Email</label>
                <input
                  type="email"
                  required
                  placeholder="partner@domain.com"
                  value={partnerEmail}
                  onChange={(e) => setPartnerEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Referral Slug Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HACKER25"
                  value={partnerCode}
                  onChange={(e) => setPartnerCode(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs uppercase font-mono text-stone-800 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-stone-700 block mb-1">Payout Address (Solana, EVM, or Stripe Email)</label>
              <input
                type="text"
                placeholder="e.g. 0x71C... (USDC) or stripe.email@account.com"
                value={payoutAddress}
                onChange={(e) => setPayoutAddress(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono text-stone-800 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-sm"
            >
              Register Partner Program Link
            </button>
          </form>

        </motion.div>
      )}

      {/* Official Receipt Modal */}
      {selectedReceiptOrder && (
        <ReceiptModal
          order={selectedReceiptOrder}
          isOpen={!!selectedReceiptOrder}
          onClose={() => setSelectedReceiptOrder(null)}
        />
      )}

    </motion.div>
  );
};
