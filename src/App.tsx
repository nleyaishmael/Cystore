/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ProductGrid } from './components/store/ProductGrid';
import { ProductDetailModal } from './components/store/ProductDetailModal';
import { CartDrawer } from './components/store/CartDrawer';
import { CheckoutModal } from './components/store/CheckoutModal';
import { CustomerVault } from './components/store/CustomerVault';
import { AdminOperationsDashboard } from './components/admin/AdminOperationsDashboard';
import { AdminStatisticsDashboard } from './components/admin/AdminStatisticsDashboard';
import { NotificationToast } from './components/common/NotificationToast';
import { motion, AnimatePresence } from 'motion/react';

const MainContent: React.FC = () => {
  const { viewMode, setReferralCode, recordAffiliateClick } = useStore();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Check URL params for affiliate referral links (e.g. ?ref=TECHLAUNCH)
  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const ref = urlParams.get('ref');
      if (ref) {
        setReferralCode(ref.toUpperCase());
        recordAffiliateClick(ref.toUpperCase());
      }
    } catch (e) {
      console.error(e);
    }
  }, [setReferralCode, recordAffiliateClick]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 selection:bg-amber-500 selection:text-white">
      {/* Header */}
      <Header />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {viewMode === 'store' && (
            <motion.div
              key="store"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <ProductGrid />
            </motion.div>
          )}

          {viewMode === 'customer_library' && (
            <motion.div
              key="customer_library"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <CustomerVault />
            </motion.div>
          )}

          {viewMode === 'admin_operations' && (
            <motion.div
              key="admin_operations"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <AdminOperationsDashboard />
            </motion.div>
          )}

          {viewMode === 'admin_statistics' && (
            <motion.div
              key="admin_statistics"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <AdminStatisticsDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals and Drawers */}
      <ProductDetailModal />
      <CartDrawer onOpenCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
      <NotificationToast />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
