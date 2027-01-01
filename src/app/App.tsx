
import { useEffect, type ReactNode } from 'react';
import { HashRouter, Routes, Route, Outlet, Navigate, useLocation } from 'react-router';
import { Analytics } from '@vercel/analytics/react';
import { Youtube } from 'lucide-react';
import { LangProvider, useLang } from './i18n';
import { youtubeChannel } from './data';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { EventBanner } from './components/EventBanner';
import { Panchang } from './components/Panchang';
import { About } from './components/About';
import { History } from './components/History';
import { Temple } from './components/Temple';
import { Aarti } from './components/Aarti';
import { Festivals } from './components/Festivals';
import { Events } from './components/Events';
import { Gallery } from './components/Gallery';
import { Guestbook } from './components/Guestbook';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { InstallPrompt } from './components/InstallPrompt';
import { VirtualDiya } from './components/VirtualDiya';
import { Admin } from './components/Admin';
import { NoticeBar } from './components/NoticeBar';
import { Jaap, JaapButton } from './components/Jaap';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <Navigation />
      <main><Outlet /></main>
      <Footer />
      <Chatbot />
      <InstallPrompt />
    </div>
  );
}

const Page = ({ children }: { children: ReactNode }) => <div className="pt-20">{children}</div>;

function YoutubeButton() {
  const { t } = useLang();
  return (
    <div className="container mx-auto px-4 mt-6">
      <a
        href={youtubeChannel}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-lg"
      >
        <Youtube size={22} /> {t('हमारा YouTube चैनल देखें', 'Watch our YouTube channel')}
      </a>
    </div>
  );
}

function Home() {
  return (
    <>
      <NoticeBar />
      <Hero />
      <JaapButton />
      <VirtualDiya />
      <section className="py-10 bg-orange-50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-6">
          <EventBanner />
          <Panchang />
        </div>
        <YoutubeButton />
      </section>
      <About /><History /><Temple /><Aarti /><Festivals /><Events /><Gallery /><Location /><Contact />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<Page><About /></Page>} />
            <Route path="history" element={<Page><History defaultOpen /></Page>} />
            <Route path="temple" element={<Page><Temple defaultOpen /></Page>} />
            <Route path="aarti" element={<Page><Aarti defaultOpen /></Page>} />
            <Route path="panchang" element={<Page><section className="py-10 bg-orange-50"><div className="container mx-auto px-4 max-w-xl"><Panchang /></div></section></Page>} />
            <Route path="festivals" element={<Page><Festivals /></Page>} />
            <Route path="events" element={<Page><Events /></Page>} />
            <Route path="gallery" element={<Page><Gallery /></Page>} />
            <Route path="guestbook" element={<Page><Guestbook /></Page>} />
            <Route path="diya" element={<Page><VirtualDiya /></Page>} />
            <Route path="jaap" element={<Page><Jaap /></Page>} />
            <Route path="location" element={<Page><Location /></Page>} />
            <Route path="contact" element={<Page><Contact /></Page>} />
            <Route path="admin" element={<Page><Admin /></Page>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
      <Analytics />
    </LangProvider>
  );
}
