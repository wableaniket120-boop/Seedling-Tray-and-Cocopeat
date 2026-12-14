/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProductsPage } from './components/ProductsPage';
import type { PageRoute } from './data/catalog';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [inspectedTrayCells, setInspectedTrayCells] = useState<number | undefined>(undefined);
  const [pendingSectionId, setPendingSectionId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!pendingSectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      setPendingSectionId(undefined);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [activePage, pendingSectionId]);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    setPendingSectionId(sectionId);

    if (page === activePage && sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (page === activePage && !sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInspectTrayCell = (cells: number) => {
    setInspectedTrayCells(cells);
    setActivePage('products');
    setPendingSectionId('seedling-trays');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onInspectTrayCell={handleInspectTrayCell}
          />
        ) : (
          <ProductsPage
            initialTrayCells={inspectedTrayCells}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
