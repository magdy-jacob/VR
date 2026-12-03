'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { LandingSections } from '@/components/LandingSections';
import { OrderDrawer } from '@/components/OrderDrawer';
import { VrPreloader } from '@/components/VrPreloader';
import { MotionEffects } from '@/components/MotionEffects';

export default function HomePage() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState<'prism-standard' | 'prism-pro'>(
    'prism-standard'
  );

  const handleOpenOrder = (edition: 'prism-standard' | 'prism-pro' = 'prism-standard') => {
    setSelectedEdition(edition);
    setOrderOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#070302] text-[#faf4ee]">
      <VrPreloader />
      <MotionEffects />
      <Navbar onOpenOrder={() => handleOpenOrder('prism-standard')} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection onOpenOrder={handleOpenOrder} />
        <LandingSections onOpenOrder={handleOpenOrder} />
      </main>
      {orderOpen && (
        <OrderDrawer
          key={selectedEdition}
          open={orderOpen}
          initialEdition={selectedEdition}
          onClose={() => setOrderOpen(false)}
        />
      )}
    </div>
  );
}
