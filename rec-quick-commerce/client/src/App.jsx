import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import ShopSelect from './pages/ShopSelect.jsx';
import ProductCatalogue from './pages/ProductCatalogue.jsx';
import Cart from './pages/Cart.jsx';
import Payment from './pages/Payment.jsx';
import SwiftPayment from './pages/SwiftPayment.jsx';
import OrderConfirm from './pages/OrderConfirm.jsx';

export default function App() {
  const location = useLocation();

  return (
    <div className="appShell">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<ShopSelect />} />
          <Route path="/shop/:shopSlug" element={<ProductCatalogue />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/payment/swift" element={<SwiftPayment />} />
          <Route path="/order/:orderId" element={<OrderConfirm />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
