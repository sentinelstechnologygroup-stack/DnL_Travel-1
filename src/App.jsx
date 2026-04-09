// src/App.jsx
import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';

import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import PlanMyTrip from '@/pages/PlanMyTrip';
import TravelStyles from '@/pages/TravelStyles';
import Cruises from '@/pages/Cruises';
import Caribbean from '@/pages/Caribbean';
import Europe from '@/pages/Europe';
import GroupTravel from '@/pages/GroupTravel';
import Honeymoons from '@/pages/Honeymoons';
import About from '@/pages/About';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import ThankYou from '@/pages/ThankYou';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import CruisePlanning from '@/pages/ppc/CruisePlanning';
import CaribbeanAllInclusive from '@/pages/ppc/CaribbeanAllInclusive';
import HoneymoonTravel from '@/pages/ppc/HoneymoonTravel';
import GroupTravelPlanning from '@/pages/ppc/GroupTravelPlanning';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-border border-t-secondary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/plan-my-trip" element={<PlanMyTrip />} />
        <Route path="/travel-styles" element={<TravelStyles />} />
        <Route path="/cruises" element={<Cruises />} />
        <Route path="/caribbean" element={<Caribbean />} />
        <Route path="/europe" element={<Europe />} />
        <Route path="/group-travel" element={<GroupTravel />} />
        <Route path="/honeymoons" element={<Honeymoons />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cruise-planning" element={<CruisePlanning />} />
        <Route path="/caribbean-all-inclusive" element={<CaribbeanAllInclusive />} />
        <Route path="/honeymoon-travel" element={<HoneymoonTravel />} />
        <Route path="/group-travel-planning" element={<GroupTravelPlanning />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <div className="min-h-screen w-full bg-background text-foreground">
          <Router>
            <AuthenticatedApp />
          </Router>
        </div>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;