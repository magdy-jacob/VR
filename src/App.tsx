import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LandingSections } from './components/LandingSections';
import { OrderDrawer } from './components/OrderDrawer';

export default function App() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState<'prism-standard' | 'prism-pro'>(
    'prism-standard'
  );

  const handleOpenOrder = (edition: 'prism-standard' | 'prism-pro' = 'prism-standard') => {
    setSelectedEdition(edition);
    setOrderOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      <Navbar onOpenOrder={() => handleOpenOrder('prism-standard')} />
      <main>
        <HeroSection onOpenOrder={handleOpenOrder} />
        <LandingSections onOpenOrder={handleOpenOrder} />
      </main>
      <OrderDrawer
        open={orderOpen}
        initialEdition={selectedEdition}
        onClose={() => setOrderOpen(false)}
      />
    </div>
  );
}
