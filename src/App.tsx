/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Layout } from './components/Layout';
import { CartProvider } from './context/CartContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ShopPage } from './pages/ShopPage';

function PageView() {
  const { page } = useRouter();

  switch (page) {
    case 'shop.html':
      return <ShopPage />;
    case 'about.html':
      return <AboutPage />;
    case 'services.html':
      return <ServicesPage />;
    case 'contact.html':
      return <ContactPage />;
    case 'cart.html':
      return <CartPage />;
    case 'faq.html':
      return <FaqPage />;
    case 'index.html':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Layout>
          <PageView />
        </Layout>
      </CartProvider>
    </RouterProvider>
  );
}
