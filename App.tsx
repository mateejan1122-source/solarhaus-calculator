
import React, { useState, useRef, useEffect } from 'react';
import { Step, CalculatorData } from './types';
import StepIndicator from './components/StepIndicator';
import RegionMap from './components/RegionMap';
import IntegratedStep from './components/IntegratedStep';
import ResultsView from './components/ResultsView';


const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.Region);
  const [activePage, setActivePage] = useState<'home' | 'impressum' | 'datenschutz'>('home');
  const [isDownloading, setIsDownloading] = useState(false);
  const [data, setData] = useState<CalculatorData>({
    state: null,
    region: null,
    climateZone: null,
    sunHours: 1750,
    roofType: 'saddle',
    roofFactor: 1.0,
    hausstrom: 3500,
    heizstrom: 0,
    eVahrzeug: 0,
  });

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  /**
   * Enhanced High-Fidelity Capture Logic
   */
  const captureApplicationState = async () => {
    const html2canvas = (window as any).html2canvas;
    if (isDownloading || !pageRef.current || !html2canvas) return;

    setIsDownloading(true);
    const element = pageRef.current;

    try {
      await new Promise(r => setTimeout(r, 150));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.offsetWidth,
        windowHeight: document.documentElement.scrollHeight,
        onclone: (clonedDoc: Document, originalElement: HTMLElement) => {
          const clonedImages = clonedDoc.querySelectorAll('img');
          clonedImages.forEach((img: any) => {
            if (img.src.includes('ad6b979f752c2f6ab4dac1d2')) {
              img.style.filter = 'grayscale(100%) brightness(0.9)';
              img.style.webkitFilter = 'grayscale(100%) brightness(0.9)';
              img.style.opacity = '0.6';
            }
          });

          const originalSvgs = originalElement.querySelectorAll('svg');
          const clonedSvgs = clonedDoc.querySelectorAll('svg');

          clonedSvgs.forEach((svg: any, i: number) => {
            const originalSvg = originalSvgs[i];
            if (originalSvg) {
              const width = originalSvg.getBoundingClientRect().width;
              const height = originalSvg.getBoundingClientRect().height;
              if (width > 0 && height > 0) {
                svg.setAttribute('width', width.toString());
                svg.setAttribute('height', height.toString());
                svg.style.width = `${width}px`;
                svg.style.height = `${height}px`;
              }
            }
          });

          const btnUI = clonedDoc.querySelector('[data-capture-ui="true"]');
          if (btnUI) (btnUI as HTMLElement).style.display = 'none';
        }
      });

      const timestamp = new Date().toLocaleDateString('de-DE').replace(/\//g, '-');
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `SolarHaus-Snapshot-${timestamp}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Snapshot generation failed:", err);
      alert("Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleStateSelect = (stateName: string, hours: number) => {
    setData({ ...data, state: stateName, sunHours: hours });
  };

  const handleNextFromRegion = () => {
    if (data.state) {
      setCurrentStep(Step.Integrated);
      document.getElementById('calculator-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToRegion = () => {
    setCurrentStep(Step.Region);
    document.getElementById('calculator-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNextToResult = () => {
    if (data.roofType) {
      setCurrentStep(Step.Result);
      document.getElementById('calculator-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToIntegrated = () => {
    setCurrentStep(Step.Integrated);
    document.getElementById('calculator-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRoofSelect = (roofId: string, factor: number) => {
    setData({ ...data, roofType: roofId, roofFactor: factor });
  };

  const handleConsumptionChange = (field: string, value: number) => {
    setData({ ...data, [field]: value });
  };

  const LogoGrid = () => (
    <div className="flex items-center justify-center">
      <img
        src="https://i.pixi.mg/i/ad6b979f752c2f6ab4dac1d2.png"
        alt="SolarHaus Logo"
        crossOrigin="anonymous"
        className="h-8 md:h-10 w-auto"
        style={{ filter: 'grayscale(100%) brightness(0.9)', opacity: 0.6 }}
      />
    </div>
  );

  const LegalPage = ({ type }: { type: 'impressum' | 'datenschutz' }) => {
    const isImpressum = type === 'impressum';
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <nav className="bg-solar-dark py-4 md:py-6 flex justify-center items-center sticky top-0 z-50 shadow-lg">
          <button onClick={() => setActivePage('home')} className="hover:scale-105 transition-transform">
            <LogoGrid />
          </button>
        </nav>
        <main className="flex-grow max-w-4xl mx-auto px-6 py-12 md:py-24 text-solar-dark">
          <button
            onClick={() => setActivePage('home')}
            className="text-[10px] font-black uppercase tracking-widest text-solar-green mb-10 flex items-center group"
          >
            <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> ZURÜCK ZUR STARTSEITE
          </button>
          <h1 className="text-3xl md:text-4xl font-black mb-12 tracking-tight">{isImpressum ? 'Impressum' : 'Datenschutzerklärung'}</h1>
          <div className="space-y-12 text-gray-600 leading-relaxed">
            {isImpressum ? (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Angaben gemäß § 5 TMG</h3>
                  <p className="font-bold text-lg text-solar-dark">SolarHaus GmbH</p>
                  <p>Sonnenallee 123<br />10115 Berlin</p>
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Vertreten durch</h3>
                  <p>Geschäftsführer: Dr. Alexander Sonnenfeld</p>
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Kontakt</h3>
                  <p>Telefon: +49 (0) 30 1234567-0</p>
                  <p>E-Mail: kontakt@solarhaus-energy.de</p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>
                <h2 className="text-xl font-black text-solar-dark mt-8 mb-4">Datenerfassung</h2>
                <p>Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.</p>
              </div>
            )}
          </div>
        </main>
        <footer className="bg-gray-50 py-12 px-6 text-center border-t border-gray-100">
          <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest">© 2024 SolarHaus GmbH | Alle Rechte Vorbehalten</p>
        </footer>
      </div>
    );
  };

  if (activePage === 'impressum') return <LegalPage type="impressum" />;
  if (activePage === 'datenschutz') return <LegalPage type="datenschutz" />;

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden font-sans relative">

      {/* IMPROVED SNAPSHOT BUTTON - Adjusted for Mobile */}
      <div
        data-capture-ui="true"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[1000]"
      >
        <button
          onClick={captureApplicationState}
          disabled={isDownloading}
          className={`group bg-solar-dark text-white p-3 md:pl-4 md:pr-6 md:py-4 rounded-full shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] md:shadow-[0_30px_60px_-10px_rgba(0,0,0,0.4)] transition-all flex items-center gap-4 border border-white/10 ${isDownloading ? 'opacity-70 cursor-wait' : 'hover:scale-110 active:scale-95 hover:bg-black'}`}
        >
          {isDownloading ? (
            <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <div className="bg-solar-green p-2 rounded-full shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] hidden md:block">Snapshot</span>
            </>
          )}
        </button>
      </div>

      <div ref={pageRef} className="flex flex-col w-full bg-white">
        <nav className="bg-solar-dark py-4 md:py-6 flex justify-center items-center sticky top-0 z-50 shadow-lg border-b border-white/5">
          <LogoGrid />
        </nav>

        <section className="bg-solar-dark pt-12 pb-32 md:pb-48 px-6 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-solar-green/10 blur-[150px] rounded-full pointer-events-none"></div>
          <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-8">
              <div className="flex space-x-0.5">
                {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-solar-green text-sm">★</span>)}
              </div>
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">4.9/5 Bewertung (Google)</p>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-8 md:mb-12">
              Über 10.000 Kunden <br className="hidden md:block" /> sparen bis zu <span className="text-solar-orange">100 € mtl.</span>
            </h1>
            <button
              onClick={() => document.getElementById('calculator-anchor')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#1a2332] border border-white/10 text-white px-8 md:px-12 py-4 md:py-5 rounded-full font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em] hover:bg-[#253041] hover:border-white/20 transition-all shadow-xl"
            >
              JETZT ERSPARNIS BERECHNEN
            </button>
          </div>
        </section>

        <section id="calculator-anchor" className="px-4 md:px-6 -mt-20 md:-mt-32 relative z-20">
          <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] md:shadow-[0_80px_180px_-40px_rgba(0,0,0,0.2)] p-6 md:p-20 border border-gray-100 text-solar-dark">
            <StepIndicator currentStep={currentStep} />
            <div className="mt-8">
              {currentStep === Step.Region && (
                <RegionMap onSelect={handleStateSelect} onNext={handleNextFromRegion} selectedState={data.state} />
              )}
              {currentStep === Step.Integrated && (
                <IntegratedStep
                  selectedRoof={data.roofType}
                  hausstrom={data.hausstrom}
                  heizstrom={data.heizstrom}
                  eVahrzeug={data.eVahrzeug}
                  onRoofSelect={handleRoofSelect}
                  onConsumptionChange={handleConsumptionChange}
                  onBack={handleBackToRegion}
                  onNext={handleNextToResult}
                />
              )}
              {currentStep === Step.Result && (
                <ResultsView
                  data={data}
                  onBack={handleBackToIntegrated}
                />
              )}
            </div>
          </div>
        </section>

        <section className="bg-white pt-16 md:pt-24 pb-20 md:pb-32 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-16 md:mb-24 text-center md:text-left md:px-10">
            <div className="flex items-center space-x-4 mb-8 md:mb-0">
              <span className="text-3xl md:text-4xl font-black text-solar-dark tracking-tighter">500+</span>
              <p className="text-[9px] font-bold text-gray-400 uppercase leading-tight tracking-widest">Unterstützte <br /> Unternehmen <br /> und Häuser</p>
            </div>
            <div className="flex items-center space-x-4 mb-8 md:mb-0">
              <span className="text-3xl md:text-4xl font-black text-solar-dark tracking-tighter">99%</span>
              <p className="text-[9px] font-bold text-gray-400 uppercase leading-tight tracking-widest">Kundenzufriedenheit</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-3xl md:text-4xl font-black text-solar-dark tracking-tighter">20+</span>
              <p className="text-[9px] font-bold text-gray-400 uppercase leading-tight tracking-widest">Jahre <br /> Markterfahrung</p>
            </div>
          </div>
          <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
            {[
              { name: 'Emily', amount: '85 €', yield: '6.500 kWh p.a.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&h=256&fit=crop' },
              { name: 'David', amount: '120 €', yield: '9.200 kWh p.a.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop' }
            ].map((t, i) => (
              <div key={i} className="bg-solar-dark rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-14 text-white text-left relative overflow-hidden shadow-2xl">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start relative z-10 text-center md:text-left">
                  <img crossOrigin="anonymous" src={t.img} className="w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-white/20 flex-shrink-0 object-cover shadow-xl" alt={t.name} />
                  <div>
                    <h2 className="text-2xl md:text-4xl font-black leading-tight mb-6">
                      {t.name} spart monatlich <span className="text-solar-green">{t.amount}</span> <br className="hidden md:block" />
                      und produziert bis zu <span className="text-solar-orange">{t.yield}</span> Strom.

                    </h2>
                    <p className="text-gray-400 text-sm italic mb-4 md:mb-10 max-w-2xl leading-relaxed">
                      "Der Wechsel zu Solar war die beste Entscheidung. Ich spare nicht nur Geld, sondern helfe auch der Umwelt."
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-16 md:py-32 px-6 border-t border-gray-50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 md:mb-8 text-2xl md:text-3xl shadow-sm">⚡</div>
              <h4 className="font-black text-lg md:text-xl mb-3 md:mb-4 text-solar-dark">Energie Unabhängigkeit</h4>
              <p className="text-gray-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-[200px]">Werden Sie autark und produzieren Sie Ihren eigenen grünen Strom.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 md:mb-8 text-2xl md:text-3xl shadow-sm">💰</div>
              <h4 className="font-black text-lg md:text-xl mb-3 md:mb-4 text-solar-dark">Langfristige Ersparnis</h4>
              <p className="text-gray-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-[200px]">Schützen Sie sich gegen steigende Energiekosten der Anbieter.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 md:mb-8 text-2xl md:text-3xl shadow-sm">🛠️</div>
              <h4 className="font-black text-lg md:text-xl mb-3 md:mb-4 text-solar-dark">Wartungsfrei</h4>
              <p className="text-gray-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-[200px]">Moderne Solaranlagen sind extrem langlebig und wartungsarm.</p>
            </div>
          </div>
        </section>

        <section className="bg-[#f2f8f3] py-20 md:py-32 px-6 md:px-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
            <div className="lg:col-span-4 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-black text-solar-dark leading-[1.1] mb-6 md:mb-8">9/10 <br className="hidden md:block" /> Kunden <br className="hidden md:block" /> empfehlen <br className="hidden md:block" /> uns!</h2>
              <div className="flex justify-center lg:justify-start space-x-1">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-8 md:w-10 h-2 bg-solar-green rounded-full"></div>)}
              </div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {[
                { name: 'Max Mustermann', city: 'Berlin', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&h=256&fit=crop' },
                { name: 'Julia Weber', city: 'München', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop' },
                { name: 'Lukas Schmidt', city: 'Hamburg', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&fit=crop' },
                { name: 'Sara Becker', city: 'Köln', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop' }
              ].map((review, i) => (
                <div key={i} className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-4 md:space-x-6">
                  <img crossOrigin="anonymous" src={review.avatar} className="w-12 h-12 md:w-14 md:h-14 rounded-full flex-shrink-0 object-cover shadow-sm grayscale" alt={review.name} />
                  <div>
                    <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-900 mb-1">{review.name}</p>
                    <p className="text-[7px] md:text-[8px] font-bold text-gray-300 mb-6 md:mb-8">{review.city.toUpperCase()}</p>
                    <p className="text-[9px] md:text-[10px] text-gray-400 font-medium leading-relaxed">"Die Beratung war hervorragend und alles wurde wie versprochen eingehalten."</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-solar-green py-24 md:py-32 px-6 md:px-10 text-center relative overflow-hidden">
          <h2 className="text-4xl md:text-[5rem] font-black text-white mb-12 md:mb-16 tracking-tight relative z-10 leading-[1.1]">Sichern Sie sich jetzt <br className="hidden md:block" /> Ihre Ersparnis.</h2>
          <button
            onClick={() => document.getElementById('calculator-anchor')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-solar-orange text-white px-10 md:px-20 py-5 md:py-7 rounded-full font-black text-xs md:text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] shadow-2xl hover:bg-orange-600 transition-all hover:scale-105 active:scale-95 relative z-10"
          >
            Jetzt Ersparnis berechnen!
          </button>
        </section>

        <footer className="bg-solar-dark py-16 md:py-24 px-8 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
            <LogoGrid />
            <div className="flex flex-col sm:flex-row gap-6 md:gap-12">
              <button
                onClick={() => setActivePage('impressum')}
                className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors"
              >Impressum</button>
              <button
                onClick={() => setActivePage('datenschutz')}
                className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors"
              >Datenschutz</button>
            </div>
            <p className="text-white/20 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em]">© 2024 SOLARHAUS GMBH</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
