import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  Coins, 
  ShieldCheck, 
  CheckCircle2, 
  Copy, 
  Check, 
  Download, 
  Key, 
  ArrowRight, 
  Lock, 
  Sparkles, 
  RefreshCw,
  QrCode,
  FileText,
  Printer,
  Mail
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { motion, AnimatePresence } from 'motion/react';
import { Order, PaymentMethod } from '../../types';
import { ReceiptModal } from '../common/ReceiptModal';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { 
    cart, 
    cartTotal, 
    appliedCoupon, 
    referralCode, 
    processCheckout, 
    formatPrice, 
    triggerDownload,
    setViewMode,
    showToast 
  } = useStore();

  const [paymentTab, setPaymentTab] = useState<'stripe' | 'crypto'>('stripe');
  
  // Customer info
  const [customerName, setCustomerName] = useState('Sarah Miller');
  const [customerEmail, setCustomerEmail] = useState('sarah.miller@fintechops.com');

  // Stripe Card form
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('884');
  const [cardZip, setCardZip] = useState('94107');

  // Crypto state
  const [selectedCrypto, setSelectedCrypto] = useState<'SOL' | 'ETH' | 'BTC' | 'USDT'>('SOL');
  const [cryptoCopied, setCryptoCopied] = useState(false);
  const [cryptoStatus, setCryptoStatus] = useState<'waiting' | 'detected' | 'confirming' | 'confirmed'>('waiting');

  // Loading & completed order
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  if (!isOpen) return null;

  const discountAmount = appliedCoupon 
    ? (cartTotal * appliedCoupon.discountPercentage) / 100 
    : 0;
  const finalTotal = Math.max(0, cartTotal - discountAmount);

  // Crypto rates calculation
  const cryptoRates: Record<string, { rate: number; address: string; network: string }> = {
    SOL: {
      rate: 172.5,
      address: '8xZpW8K9Y3d19p7B2A9uL0qN3sM6cV1gE4hT7jR5kF2a',
      network: 'Solana Mainnet-Beta'
    },
    ETH: {
      rate: 3450.0,
      address: '0x71C9505a76E0d9059FBEbF9e94B54b42A0D1042E',
      network: 'Ethereum Mainnet (ERC-20)'
    },
    BTC: {
      rate: 64200.0,
      address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
      network: 'Bitcoin Native SegWit'
    },
    USDT: {
      rate: 1.0,
      address: '0x71C9505a76E0d9059FBEbF9e94B54b42A0D1042E',
      network: 'USDT (Polygon / Arbitrum)'
    }
  };

  const selectedCryptoInfo = cryptoRates[selectedCrypto];
  const cryptoAmountDue = Number((finalTotal / selectedCryptoInfo.rate).toFixed(selectedCrypto === 'BTC' ? 6 : selectedCrypto === 'ETH' ? 5 : 3));

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(selectedCryptoInfo.address);
    setCryptoCopied(true);
    showToast(`Copied ${selectedCrypto} merchant address!`);
    setTimeout(() => setCryptoCopied(false), 2500);
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    showToast('License key copied to clipboard!');
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Stripe submit
  const handleStripeCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerEmail || !customerName) {
      showToast('Please enter your name and email.', 'warning');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate Stripe PCI payment tokenization and server webhook response
      await new Promise((resolve) => setTimeout(resolve, 1400));

      const order = await processCheckout({
        customerName,
        customerEmail,
        paymentMethod: 'stripe_card'
      });

      setCompletedOrder(order);
    } catch (err) {
      showToast('Payment processing error, please retry.', 'warning');
    } finally {
      setIsProcessing(false);
    }
  };

  // Crypto payment simulation
  const handleCryptoSimulate = async () => {
    if (!customerEmail || !customerName) {
      showToast('Please provide your name and email for the receipt.', 'warning');
      return;
    }

    setCryptoStatus('detected');
    showToast('Unconfirmed transaction detected in mempool... awaiting block inclusions', 'info');

    setTimeout(() => {
      setCryptoStatus('confirming');
    }, 1200);

    setTimeout(async () => {
      setCryptoStatus('confirmed');
      const randomTx = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');

      const order = await processCheckout({
        customerName,
        customerEmail,
        paymentMethod: `crypto_${selectedCrypto.toLowerCase()}` as PaymentMethod,
        cryptoDetails: {
          currency: selectedCrypto,
          network: selectedCryptoInfo.network,
          walletAddress: selectedCryptoInfo.address,
          cryptoAmount: cryptoAmountDue,
          txHash: randomTx.substring(0, 10) + '...' + randomTx.substring(58),
          confirmations: 12,
          usdRate: selectedCryptoInfo.rate
        }
      });

      setCompletedOrder(order);
    }, 2600);
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          
          <div className="fixed inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-[#faf8f5] text-stone-900 w-full max-w-3xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200/80 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-stone-950 text-amber-300 flex items-center justify-center font-bold text-xs font-mono">
                  cy
                </div>
                <div>
                  <h3 className="text-sm font-bold text-stone-900 font-display">
                    {completedOrder ? 'Order Confirmed & Digital Delivery' : 'cystore Instant Checkout'}
                  </h3>
                  <p className="text-[11px] text-stone-500">256-Bit SSL Encrypted Vault Gateway</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              
              {/* SUCCESS / POST-PURCHASE STATE */}
              {completedOrder ? (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  
                  {/* Success Banner with Receipt Trigger */}
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-2xl font-bold text-emerald-950 font-display">
                      Thank You, {completedOrder.customerName}!
                    </h4>
                    <p className="text-xs text-emerald-800 max-w-md mx-auto">
                      Your digital goods, verified license keys, and official receipt have been generated. A confirmation was sent to <strong>{completedOrder.customerEmail}</strong>.
                    </p>
                    
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <span className="px-3 py-1 rounded-lg bg-emerald-100/80 text-emerald-900 text-xs font-mono font-bold">
                        Order Ref: {completedOrder.orderNumber}
                      </span>
                      
                      {/* View & Print Official Receipt Button */}
                      <button
                        onClick={() => setIsReceiptOpen(true)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 rounded-lg text-xs font-bold font-mono transition-transform hover:scale-105 cursor-pointer shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View & Print Official Receipt</span>
                      </button>
                    </div>
                  </div>

                  {/* Purchased Assets Vault */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-stone-700 uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Instant Digital Downloads & License Keys</span>
                    </h5>

                    <div className="space-y-3">
                      {completedOrder.items.map((item, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.coverImage}
                                alt={item.productTitle}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-xl object-cover border border-stone-200"
                              />
                              <div>
                                <h6 className="text-xs font-bold text-stone-900">{item.productTitle}</h6>
                                <p className="text-[11px] text-stone-500 font-mono">
                                  {item.fileName} ({item.fileSize}) • {item.licenseType}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => triggerDownload(item.fileName, `Sample Content for ${item.productTitle}. Ready for integration.`, completedOrder.id)}
                              className="px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                            >
                              <Download className="w-3.5 h-3.5 text-amber-300" />
                              <span>Download File</span>
                            </button>
                          </div>

                          {/* License Key Box (if SaaS or Codekit) */}
                          {item.licenseKey && (
                            <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/90 flex items-center justify-between text-xs">
                              <div className="flex items-center gap-2">
                                <Key className="w-3.5 h-3.5 text-amber-600" />
                                <span className="text-[11px] text-stone-500 font-mono">LICENSE KEY:</span>
                                <span className="font-mono font-bold text-stone-900">{item.licenseKey}</span>
                              </div>
                              <button
                                onClick={() => handleCopyKey(item.licenseKey!)}
                                className="flex items-center gap-1 text-[11px] text-stone-600 hover:text-stone-900 bg-white px-2 py-1 rounded-md border border-stone-200 cursor-pointer"
                              >
                                {copiedKey === item.licenseKey ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-600" />
                                    <span className="text-emerald-600 font-bold">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy Key</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Steps & Receipt Actions */}
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-xs text-stone-600">
                      <p className="font-bold text-stone-900">Access anytime in Customer Vault</p>
                      <p className="text-stone-500">Your downloads, receipts, and license tokens are stored permanently.</p>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => setIsReceiptOpen(true)}
                        className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Receipt / Invoice</span>
                      </button>

                      <button
                        onClick={() => {
                          onClose();
                          setViewMode('customer_library');
                        }}
                        className="flex-1 sm:flex-none px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                      >
                        Open Customer Vault
                      </button>
                    </div>
                  </div>

                </motion.div>
              ) : (
                /* CHECKOUT FORM STATE */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left: Payment Method & Inputs */}
                  <div className="lg:col-span-7 space-y-6">
                    
                    {/* Payment Method Switcher */}
                    <div>
                      <label className="text-xs font-bold text-stone-700 uppercase tracking-wider font-mono block mb-2">
                        Choose Payment Method
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentTab('stripe')}
                          className={`p-3 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                            paymentTab === 'stripe'
                              ? 'border-stone-900 bg-white shadow-sm ring-1 ring-stone-900'
                              : 'border-stone-200 bg-white/60 hover:bg-white text-stone-600'
                          }`}
                        >
                          <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800">
                            <CreditCard className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                            <p className="text-xs font-bold text-stone-900">Credit Card / Pay</p>
                            <p className="text-[10px] text-stone-500">Stripe PCI-DSS</p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentTab('crypto')}
                          className={`p-3 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                            paymentTab === 'crypto'
                              ? 'border-stone-900 bg-white shadow-sm ring-1 ring-stone-900'
                              : 'border-stone-200 bg-white/60 hover:bg-white text-stone-600'
                          }`}
                        >
                          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                            <Coins className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                            <p className="text-xs font-bold text-stone-900">Crypto Web3</p>
                            <p className="text-[10px] text-stone-500">SOL, ETH, BTC, USDT</p>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Customer Information */}
                    <div className="space-y-3 bg-white p-4 rounded-2xl border border-stone-200">
                      <h5 className="text-xs font-bold text-stone-800 font-mono uppercase">Delivery & Receipt Contact</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-stone-600 block mb-1">Full Name</label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-stone-600 block mb-1">Email (For Downloads & Invoice)</label>
                          <input
                            type="email"
                            required
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                          />
                        </div>
                      </div>
                    </div>

                    {/* STRIPE TAB */}
                    {paymentTab === 'stripe' && (
                      <form onSubmit={handleStripeCheckout} className="space-y-4 bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
                        <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                          <span className="text-xs font-bold text-stone-800">Card Credentials</span>
                          <div className="flex items-center gap-1.5">
                            <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-mono">VISA</span>
                            <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-mono">MC</span>
                            <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-mono">AMEX</span>
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-stone-600 block mb-1">Card Number</label>
                          <div className="relative">
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono text-stone-900 focus:outline-none focus:border-stone-900"
                            />
                            <CreditCard className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="text-[11px] font-semibold text-stone-600 block mb-1">Expires</label>
                            <input
                              type="text"
                              value={cardExp}
                              onChange={(e) => setCardExp(e.target.value)}
                              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono text-stone-900 text-center focus:outline-none focus:border-stone-900"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-semibold text-stone-600 block mb-1">CVC</label>
                            <input
                              type="text"
                              value={cardCvc}
                              onChange={(e) => setCardCvc(e.target.value)}
                              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono text-stone-900 text-center focus:outline-none focus:border-stone-900"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-semibold text-stone-600 block mb-1">Postal Code</label>
                            <input
                              type="text"
                              value={cardZip}
                              onChange={(e) => setCardZip(e.target.value)}
                              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono text-stone-900 text-center focus:outline-none focus:border-stone-900"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isProcessing}
                          className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
                        >
                          {isProcessing ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                              <span>Authorizing with Stripe...</span>
                            </>
                          ) : (
                            <>
                              <span>Pay {formatPrice(finalTotal)} & Unlock Assets</span>
                              <ArrowRight className="w-4 h-4 text-amber-300" />
                            </>
                          )}
                        </button>
                      </form>
                    )}

                    {/* CRYPTO TAB */}
                    {paymentTab === 'crypto' && (
                      <div className="space-y-4 bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
                        
                        {/* Select Crypto Token */}
                        <div>
                          <label className="text-[11px] font-semibold text-stone-600 block mb-1.5">Select Settlement Asset</label>
                          <div className="grid grid-cols-4 gap-2">
                            {(['SOL', 'ETH', 'BTC', 'USDT'] as const).map((coin) => (
                              <button
                                key={coin}
                                type="button"
                                onClick={() => {
                                  setSelectedCrypto(coin);
                                  setCryptoStatus('waiting');
                                }}
                                className={`py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                                  selectedCrypto === coin
                                    ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-2xs'
                                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                                }`}
                              >
                                {coin}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Crypto QR and Address Display */}
                        <div className="p-4 rounded-2xl bg-stone-900 text-white space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-amber-300 font-mono uppercase">Amount to Send</span>
                              <div className="text-xl font-extrabold font-mono text-white">
                                {cryptoAmountDue} {selectedCrypto}
                              </div>
                              <span className="text-[11px] text-stone-400 font-mono">≈ ${finalTotal.toFixed(2)} USD</span>
                            </div>

                            <div className="w-14 h-14 bg-white p-1 rounded-xl flex items-center justify-center">
                              <QrCode className="w-12 h-12 text-stone-900" />
                            </div>
                          </div>

                          {/* Wallet Address Box */}
                          <div className="space-y-1">
                            <span className="text-[10px] text-stone-400 font-mono">MERCHANT {selectedCrypto} WALLET ({selectedCryptoInfo.network}):</span>
                            <div className="flex items-center justify-between p-2 rounded-lg bg-stone-800 border border-stone-700 text-xs font-mono">
                              <span className="truncate mr-2 text-stone-200">{selectedCryptoInfo.address}</span>
                              <button
                                type="button"
                                onClick={handleCopyWallet}
                                className="px-2 py-1 rounded bg-stone-700 hover:bg-stone-600 text-stone-100 shrink-0 text-[10px] flex items-center gap-1 cursor-pointer"
                              >
                                {cryptoCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                <span>{cryptoCopied ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                          </div>

                          {/* Status tracker */}
                          <div className="p-3 rounded-xl bg-stone-800/80 border border-stone-700 flex items-center gap-3">
                            {cryptoStatus === 'waiting' && (
                              <>
                                <div className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
                                <span className="text-xs text-stone-300">Listening for on-chain transaction broadcast...</span>
                              </>
                            )}
                            {cryptoStatus === 'detected' && (
                              <>
                                <RefreshCw className="w-4 h-4 text-sky-400 animate-spin" />
                                <span className="text-xs text-sky-300">Transaction detected in mempool! Confirming...</span>
                              </>
                            )}
                            {cryptoStatus === 'confirming' && (
                              <>
                                <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
                                <span className="text-xs text-emerald-300">12/12 Block Confirmations verified! Releasing goods...</span>
                              </>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleCryptoSimulate}
                          disabled={cryptoStatus !== 'waiting'}
                          className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
                        >
                          <Coins className="w-4 h-4" />
                          <span>Simulate Instant On-Chain Payment</span>
                        </button>
                      </div>
                    )}

                  </div>

                  {/* Right: Order Summary */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
                      <h5 className="text-xs font-bold text-stone-800 font-mono uppercase pb-2 border-b border-stone-100">
                        Summary ({cart.length} items)
                      </h5>

                      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                        {cart.map((item) => (
                          <div key={`${item.product.id}-${item.licenseType}`} className="flex items-center justify-between text-xs">
                            <div className="min-w-0 pr-2">
                              <p className="font-bold text-stone-900 truncate">{item.product.title}</p>
                              <p className="text-[10px] text-stone-500 uppercase font-mono">{item.licenseType} License × {item.quantity}</p>
                            </div>
                            <span className="font-mono font-bold text-stone-900 shrink-0">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-600">
                        <div className="flex items-center justify-between">
                          <span>Subtotal</span>
                          <span className="font-mono">{formatPrice(cartTotal)}</span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex items-center justify-between text-emerald-700">
                            <span>Discount ({appliedCoupon.code})</span>
                            <span className="font-mono">-{formatPrice(discountAmount)}</span>
                          </div>
                        )}
                        {referralCode && (
                          <div className="flex items-center justify-between text-amber-800 text-[11px]">
                            <span>Partner Referral</span>
                            <span className="font-mono font-bold">ref={referralCode}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-base font-extrabold text-stone-900 pt-2 border-t border-stone-100 font-display">
                          <span>Total Due</span>
                          <span>{formatPrice(finalTotal)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200 text-xs text-stone-600 space-y-2">
                      <div className="flex items-center gap-1.5 text-stone-800 font-bold">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>The cystore Guarantee</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-stone-500">
                        Every asset is virus-scanned, verified by staff engineers, and includes continuous lifetime update tokens and official invoices.
                      </p>
                    </div>
                  </div>

                </div>
              )}

            </div>

          </motion.div>
        </div>
      </AnimatePresence>

      {/* Official Receipt Modal Popout */}
      {completedOrder && (
        <ReceiptModal
          order={completedOrder}
          isOpen={isReceiptOpen}
          onClose={() => setIsReceiptOpen(false)}
        />
      )}
    </>
  );
};

