import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Snowfall from './components/Snowfall';

// Customer Pages
import Home from './pages/Home';
import MenuCategories from './pages/MenuCategories';
import MenuList from './pages/MenuList';
import DishDetail from './pages/DishDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import OrderHistory from './pages/OrderHistory';
import AiMealElf from './pages/AiMealElf';
import Deliverable from './pages/Deliverable';

// Owner Pages
import OwnerDashboard from './pages/owner/Dashboard';
import OwnerOrders from './pages/owner/Orders';
import MenuEditor from './pages/owner/MenuEditor';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-christmas-darkGreen flex flex-col">
          <Snowfall />
          <Header />
          <Toast />
          <main className="flex-1">
            <Routes>
              {/* Customer Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<MenuCategories />} />
              <Route path="/menu/:categoryId" element={<MenuList />} />
              <Route path="/dish/:dishId" element={<DishDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order/:orderId/confirmation" element={<OrderConfirmation />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/ai-meal-elf" element={<AiMealElf />} />
              <Route path="/deliverable.md" element={<Deliverable />} />
              
              {/* Owner Routes */}
              <Route path="/owner" element={<OwnerDashboard />} />
              <Route path="/owner/orders" element={<OwnerOrders />} />
              <Route path="/owner/menu" element={<MenuEditor />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;

