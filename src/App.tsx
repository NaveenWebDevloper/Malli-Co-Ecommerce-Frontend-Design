import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { Homepage } from './components/Homepage';
import { ShopPage } from './components/ShopPage';
import { DetailPage } from './components/DetailPage';
import { CheckoutPage } from './components/CheckoutPage';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

// Inner shell component to access the context values
const AppContent: React.FC = () => {
  const { currentPage } = useShop();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage />;
      case 'shop':
        return <ShopPage />;
      case 'detail':
        return <DetailPage />;
      case 'checkout':
        return <CheckoutPage />;
      default:
        return <Homepage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Dynamic scrolling header */}
      <Header />
      
      {/* Center content slot */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Floating cart drawer */}
      <CartDrawer />

      {/* Sticky base footer */}
      <Footer />
    </div>
  );
};

// Global App wrapper loading context provider
function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}

export default App;
