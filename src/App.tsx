import {useEffect, useState} from 'react';
import {BarbersSection} from './components/BarbersSection';
import {
  BusinessCustomizerDrawer,
  CustomizerTab,
} from './components/BusinessCustomizerDrawer';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {HoursLocationSection} from './components/HoursLocationSection';
import {Navbar} from './components/Navbar';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesSection} from './components/ServicesSection';
import {
  BarbershopConfig,
  DEFAULT_BARBERSHOP_CONFIG,
} from './config/barbershopConfig';

const STORAGE_KEY = 'vertice_barbearia_config_v1';

export default function App() {
  const [config, setConfig] = useState<BarbershopConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return {...DEFAULT_BARBERSHOP_CONFIG, ...JSON.parse(saved)};
      }
    } catch {
      // Ignora erro de localStorage indisponível
    }
    return DEFAULT_BARBERSHOP_CONFIG;
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<CustomizerTab>('brand');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignora falha ao gravar cache local
    }

    const isDemo = config.isDemoMode;
    const brandName = config.brandName;
    const displayName = isDemo ? `${brandName} (Modelo Demonstrativo)` : brandName;

    // Atualiza título da página
    document.title = `${brandName} — Cortes de Precisão e Agendamento WhatsApp`;

    // Meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', config.heroSubtitle);
    }

    // Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `${displayName} — Cortes de Precisão e Agendamento WhatsApp`);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', config.heroSubtitle);
    }
    const ogSite = document.querySelector('meta[property="og:site_name"]');
    if (ogSite) {
      ogSite.setAttribute('content', brandName);
    }

    // Twitter
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) {
      twTitle.setAttribute('content', `${displayName} — Cortes de Precisão e Agendamento WhatsApp`);
    }
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) {
      twDesc.setAttribute('content', config.heroSubtitle);
    }

    // Schema.org LocalBusiness
    const jsonLdEl = document.getElementById('barbershop-jsonld');
    if (jsonLdEl) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'HairSalon',
        name: displayName,
        description: config.heroSubtitle,
        telephone: config.whatsappDisplay,
        address: {
          '@type': 'PostalAddress',
          streetAddress: config.addressStreet,
          addressLocality: config.addressCityState,
          postalCode: config.addressCep,
          addressCountry: 'BR',
        },
      };
      jsonLdEl.textContent = JSON.stringify(schema);
    }
  }, [config]);

  const openCustomizerAt = (tab: CustomizerTab) => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_BARBERSHOP_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F6]">
      {/* Link de acessibilidade: pular para o conteúdo principal */}
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#8B5CF6] focus:text-white focus:rounded-lg focus:font-semibold"
      >
        Pular para o conteúdo
      </a>

      <Navbar
        brandName={config.brandName}
        whatsappNumber={config.whatsappNumber}
      />

      <main>
        <HeroSection
          config={config}
          onOpenCustomizer={() => openCustomizerAt('brand')}
        />
        <ServicesSection config={config} />
        <GallerySection config={config} />
        <BarbersSection
          config={config}
          onOpenCustomizer={() => openCustomizerAt('brand')}
        />
        <HoursLocationSection config={config} />
        <ReviewsSection
          config={config}
          onOpenReviewsEditor={() => openCustomizerAt('reviews')}
        />
      </main>

      <Footer
        config={config}
        onOpenCustomizer={() => openCustomizerAt('brand')}
      />

      <BusinessCustomizerDrawer
        key={`${drawerOpen}-${drawerTab}`}
        isOpen={drawerOpen}
        initialTab={drawerTab}
        config={config}
        onChange={setConfig}
        onReset={handleResetConfig}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
