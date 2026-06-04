import { BrowserRouter } from 'react-router';
import { CartProvider } from './stores/cartStore';
import Navbar from './components/Layout/Navbar';
import AppRouter from './router';
import './styles/global.scss';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <AppRouter />
      </CartProvider>
    </BrowserRouter>
  );
}
