import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
// Page Imports
import Home from './pages/Home';
import Browse from './pages/Browse';
import Category from './pages/Category';
import AnimeDetail from './pages/AnimeDetail';
import SearchResults from './pages/SearchResults';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Login from './pages/Login';

// Instantiate caching React Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Prevent aggressive network requests on tab change
      retry: 1, // Only retry failed requests once
    },
  },
});

// Scroll restoration handler
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Global theme variables synchronization
function ThemeSynchronizer() {
  const { pathname } = useLocation();

  useEffect(() => {
    const updateColors = () => {
      // Skip synchronization if we are on details page (handled page-internally)
      if (pathname.startsWith('/anime/')) return;
      
      document.documentElement.style.setProperty('--anime-primary', '#f59e0b');
      document.documentElement.style.setProperty('--anime-secondary', '#d97706');
      document.documentElement.style.setProperty('--anime-accent', '#fcd34d');
      document.documentElement.style.setProperty('--anime-glow', 'rgba(245, 158, 11, 0.45)');
      document.documentElement.style.setProperty('--anime-glow-rgb', '245, 158, 11');
    };

    updateColors();
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <ScrollToTop />
        <ThemeSynchronizer />
        <div className="flex flex-col min-h-screen bg-dark-950 text-neutral-200">
          {/* Header Navigation */}
          <NavBar />
          
          {/* Page Routing Container */}
          <main className="flex-grow flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/category/:categoryName" element={<Category />} />
              <Route path="/anime/:id" element={<AnimeDetail />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Footer Navigation */}
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}
