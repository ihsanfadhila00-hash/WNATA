import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { DemoModal } from './components/DemoModal';
import { HeroSection } from './components/HeroSection';
import { ImpactAndRoleSection } from './components/ImpactAndRoleSection';
import { ModulePreviewModal } from './components/ModulePreviewModal';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProcessAndStatsSection } from './components/ProcessAndStatsSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TestimonialsAndCtaSection } from './components/TestimonialsAndCtaSection';
import { PLATFORM_MODULES, PlatformModule } from './data/wnataData';

export type ThemeMode = 'light' | 'dark';
export type AppView = 'landing' | 'admin';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('wnata-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'dark';
}

function getInitialView(): AppView {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1' || window.location.hash === '#admin') {
      return 'admin';
    }
  } catch {
    // ignore
  }
  return 'landing';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [view, setView] = useState<AppView>(getInitialView);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Growth Terpadu');
  const [activeModule, setActiveModule] = useState<PlatformModule | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('wnata-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenDemo = (planName: string = 'Growth Terpadu') => {
    setSelectedPlan(planName);
    setDemoModalOpen(true);
  };

  const handleSelectModuleById = (moduleId: string) => {
    const found = PLATFORM_MODULES.find((m) => m.id === moduleId) ?? PLATFORM_MODULES[0];
    setActiveModule(found);
  };

  const handleScrollToEcosystem = () => {
    const el = document.getElementById('ekosistem');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAdmin = () => {
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleExitAdmin = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (view === 'admin') {
    return (
      <AdminDashboard
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onExitAdmin={handleExitAdmin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070709] dark:text-zinc-100">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenDemo={handleOpenDemo}
        onOpenAdmin={handleOpenAdmin}
      />

      <main>
        <HeroSection
          onOpenDemo={handleOpenDemo}
          onExploreEcosystem={handleScrollToEcosystem}
        />

        <SolutionsSection onSelectModule={handleSelectModuleById} />

        <ImpactAndRoleSection onOpenDemo={handleOpenDemo} />

        <AboutSection onOpenDemo={handleOpenDemo} />

        <ShowcaseSection onOpenModule={setActiveModule} />

        <ProcessAndStatsSection />

        <PricingSection onSelectPlan={handleOpenDemo} />

        <TestimonialsAndCtaSection
          onOpenDemo={handleOpenDemo}
          onOpenAdmin={handleOpenAdmin}
        />
      </main>

      <ModulePreviewModal
        module={activeModule}
        onClose={() => setActiveModule(null)}
        onBookDemo={handleOpenDemo}
      />

      <DemoModal
        isOpen={demoModalOpen}
        initialPlan={selectedPlan}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}
