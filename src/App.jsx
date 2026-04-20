import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import './App.css'


import MainLayout from './components/Layouts/Mainlayout.jsx';
import DashboardLayout from './components/Layouts/DashboardLayout.jsx';

import 'bootstrap/dist/css/bootstrap.min.css';
import "react-multi-carousel/lib/styles.css";
import Home from "./Views/Pages/Home/Home.jsx"
import AboutPage from './Views/Pages/About/Aboutpage.jsx';
import ContactPage from './Views/Pages/Contact/Contactpage.jsx';

import Donationpage from './Views/Pages/Donation/donationPage.jsx';
import News from "./Views/Pages/News/newspage.jsx";
import Programs from "./Views/Pages/Programs/Programspage.jsx";
import Certificatepage from "./Views/Pages/Certificates/Certificatepage.jsx"
import PrivacyPage from './Views/Pages/Privacy/privacypage.jsx';
import DonationPolicyPage from './Views/Pages/policies/donation.jsx';

import ProtectedRoute from './components/Admin/ProtectedRoute.jsx';
import LoginPage from './components/Admin/LoginPage.jsx';

import Dashboard from './components/Admin/dashboard.jsx';
import Team from './components/Admin/team.jsx';
import Contact from './components/Admin/contact.jsx';
import MaanageNews from './components/Admin/news.jsx';
import ManageDonations from './components/Admin/donations.jsx';
import ManageEvents from './components/Admin/events.jsx';

const SITE_URL = 'https://www.aakarpratishthan.in';
const DEFAULT_IMAGE = `${SITE_URL}/logo/logo_slogan.png`;

const PAGE_SEO = {
  '/': {
    title: 'Aakar Pratishthan | NGO for Education & Community Development in Raigad',
    description:
      'Aakar Pratishthan is a non-profit organization in Poladpur, Raigad focused on education support, youth development, and community welfare initiatives.',
    keywords:
      'Aakar Pratishthan, NGO Raigad, NGO Poladpur, education support NGO, community development, youth welfare, Maharashtra NGO',
  },
  '/about-us': {
    title: 'About Us | Aakar Pratishthan',
    description:
      'Learn about Aakar Pratishthan’s mission, values, and team working to empower underprivileged students and local communities.',
    keywords: 'about Aakar Pratishthan, NGO mission, NGO team, community welfare organization',
  },
  '/contact': {
    title: 'Contact Us | Aakar Pratishthan',
    description:
      'Get in touch with Aakar Pratishthan for volunteering, partnerships, donations, and social impact initiatives in Raigad.',
    keywords: 'contact Aakar Pratishthan, volunteer NGO, donate NGO, NGO partnerships',
  },
  '/donations': {
    title: 'Donate | Support Aakar Pratishthan',
    description:
      'Support Aakar Pratishthan with secure donations to help educational, social, and community development programs in Maharashtra.',
    keywords: 'donate to NGO, donate Aakar Pratishthan, support education NGO, charity donation India',
  },
  '/news': {
    title: 'News & Updates | Aakar Pratishthan',
    description:
      'Read the latest updates, stories, and community activities by Aakar Pratishthan.',
    keywords: 'Aakar Pratishthan news, NGO updates, social work events, community stories',
  },
  '/programs': {
    title: 'Programs | Aakar Pratishthan',
    description:
      'Explore our education, youth, and community support programs designed to create long-term positive change.',
    keywords: 'NGO programs, education programs, community projects, youth development initiatives',
  },
  '/certificates': {
    title: 'Certificates & Compliance | Aakar Pratishthan',
    description:
      'View registration and compliance certificates of Aakar Pratishthan for trust and transparency.',
    keywords: 'NGO certificates, NGO compliance, Aakar Pratishthan registration, trust documents',
  },
  '/privacy': {
    title: 'Privacy Policy | Aakar Pratishthan',
    description: 'Read the privacy policy of Aakar Pratishthan and understand how we handle your information.',
    keywords: 'privacy policy, Aakar Pratishthan privacy, NGO website privacy',
  },
  '/donation-policy': {
    title: 'Donation Policy | Aakar Pratishthan',
    description: 'Review Aakar Pratishthan donation, refund, and payment policies.',
    keywords: 'donation policy, refund policy NGO, Aakar Pratishthan terms',
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SeoManager() {
  const { pathname } = useLocation();
  const pageSeo = PAGE_SEO[pathname] || PAGE_SEO['/'];
  const canonicalUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`;
  const isAdminRoute = pathname.startsWith('/admin');

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: 'Aakar Pratishthan',
    url: SITE_URL,
    logo: `${SITE_URL}/logo/logo_slogan.png`,
    sameAs: [
      'https://www.facebook.com/',
      'https://www.instagram.com/',
    ],
    areaServed: 'Maharashtra, India',
    description: pageSeo.description,
  };

  return (
    <Helmet>
      <title>{pageSeo.title}</title>
      <meta name="description" content={pageSeo.description} />
      <meta name="keywords" content={pageSeo.keywords} />
      <link rel="canonical" href={canonicalUrl} />
      {isAdminRoute ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large" />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageSeo.title} />
      <meta property="og:description" content={pageSeo.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={DEFAULT_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageSeo.title} />
      <meta name="twitter:description" content={pageSeo.description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />

      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
    </Helmet>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoManager />

      <Routes>
        {/* --- Public Website Routes --- */}
        <Route element={<MainLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/about-us' element={<AboutPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/donations' element={<Donationpage />} />
          <Route path='/news' element={<News />} />
          <Route path='/programs' element={<Programs />} />
          <Route path="/certificates" element={<Certificatepage />} />
          <Route path='/privacy' element={<PrivacyPage />} />
          <Route path='/donation-policy' element={<DonationPolicyPage />} />
          <Route path='*' element={<div style={{ padding: '20px' }}><h1>Page Not Found</h1></div>} />
        </Route>

        {/* --- 2. ADD THE PUBLIC LOGIN ROUTE --- */}
        {/* This route is not protected and does not use the DashboardLayout */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* --- 3. WRAP ADMIN ROUTES IN THE PROTECTED ROUTE --- */}
        {/* This route group checks for a token.
            If a token exists, it renders the <Outlet /> (DashboardLayout).
            If not, it redirects to /admin/login.
          */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            {/* Set the default /admin route to show the dashboard.
                (Your AdminPage.jsx just renders <Dashboard/> anyway)
              */}
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="team" element={<Team />} />
            <Route path="contact" element={<Contact />} />
            <Route path="news" element={<MaanageNews />} />
            <Route path="donations" element={<ManageDonations />} />
            <Route path="events" element={<ManageEvents />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
