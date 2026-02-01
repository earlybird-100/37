
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ServiceInfo from './pages/ServiceInfo';
import Admin from './pages/Admin';
import LowCredit from './pages/LowCredit';
import OneYearRent from './pages/OneYearRent';
import { INITIAL_CARS, INITIAL_IMPORTED_CARS, INITIAL_EV_CARS, INITIAL_LOW_CREDIT_CARS, INITIAL_ONE_YEAR_CARS, LOGO_URL, QUOTES_KEY } from './constants';
import { Car, QuoteRequest, SiteConfig } from './types';

// 일반 데이터용 로컬 스토리지 훅
function useLocalStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const readValue = useCallback(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key “${key}”:`, error);
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error("Error parsing storage change", error);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  const setValue: React.Dispatch<React.SetStateAction<T>> = useCallback((value) => {
    setStoredValue((currentStoredValue) => {
      const valueToStore = value instanceof Function ? value(currentStoredValue) : value;
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting localStorage key “${key}”:`, error);
      }
      return valueToStore;
    });
  }, [key]);

  return [storedValue, setValue];
}

export const Logo: React.FC<{ className?: string; isDark?: boolean; src?: string }> = ({ className, isDark, src }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <span className={`text-2xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-gray-900'}`}>
        신차<span className="text-[#FF6B00]">DC</span>클럽
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="신차DC클럽"
      className={className}
      onError={() => setHasError(true)}
    />
  );
};

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

const Navbar: React.FC<{ config: SiteConfig }> = ({ config }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: '계약후 즉시출고', path: '/#lineup' },
    { name: '국내최저가 프로모션', path: '/#promotions' },
    { name: '1년 신차렌트', path: '/one-year' },
    { name: '저신용상품', path: '/low-credit' },
    { name: '이용가이드', path: '/info' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-24 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <Link to="/" className="flex items-center">
            <Logo src={config.logoUrl} className="h-14 md:h-20 w-auto object-contain transition-all" />
          </Link>
          
          <div className="hidden lg:flex space-x-6 xl:space-x-8 items-center">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`text-base font-bold transition-colors hover:text-[#FF6B00] ${location.pathname === item.path ? 'text-[#FF6B00]' : 'text-gray-600'}`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/#quote" className="bg-[#FF6B00] text-white px-7 py-3 rounded-full text-base font-bold hover:bg-[#E55A00] transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20 whitespace-nowrap">
              무료 견적 신청
            </Link>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-gray-600">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-6 px-4 space-y-6 animate-in fade-in slide-in-from-top-4 duration-300 shadow-xl">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              onClick={() => setIsMenuOpen(false)}
              className="block text-xl font-bold text-gray-800 hover:text-[#FF6B00]"
            >
              {item.name}
            </Link>
          ))}
          <Link 
             to="/#quote"
             onClick={() => setIsMenuOpen(false)}
             className="block text-xl font-bold text-[#FF6B00]"
          >
            무료 견적 신청
          </Link>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC<{ config: SiteConfig }> = ({ config }) => (
  <footer className="bg-gray-900 text-gray-400 py-16 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <Logo src={config.logoUrl} className="h-12 w-auto object-contain mb-8 brightness-125 grayscale-[0.3]" isDark />
        <p className="max-w-md mb-8 leading-relaxed text-sm md:text-base">
          대한민국 최저가 신차 장기렌트 & 리스 전문 서비스. <br/>
          고객님의 라이프스타일에 맞춘 최적의 차량 컨설팅을 제공합니다.
        </p>
        <div className="flex space-x-4">
          <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#FF6B00] transition-colors"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111466.png" className="w-5 invert" alt="insta" /></a>
          <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#FF6B00] transition-colors"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/KakaoTalk_logo.svg" className="w-5" alt="kakao" /></a>
        </div>
      </div>
      <div>
        <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
        <ul className="space-y-4">
          <li><Link to="/#lineup" className="hover:text-white transition-colors">즉시출고 라인업</Link></li>
          <li><Link to="/one-year" className="hover:text-white transition-colors">1년 신차렌트</Link></li>
          <li><Link to="/low-credit" className="hover:text-white transition-colors">저신용 장기렌트</Link></li>
          <li><Link to="/#quote" className="hover:text-white transition-colors">실시간 견적</Link></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-bold mb-6 text-lg">Contact</h3>
        <p className="mb-2">상담센터: {config.contactPhone}</p>
        <p className="mb-2">Email: {config.contactEmail}</p>
        <p>{config.contactHours}</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-gray-800 mt-16 pt-8 text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="whitespace-pre-line leading-relaxed">{config.footerInfo}</div>
      <Link to="/admin" className="text-gray-800 hover:text-gray-600 text-xs transition-colors cursor-default">Admin Access</Link>
    </div>
  </footer>
);

const FloatingButtons: React.FC<{ config: SiteConfig }> = ({ config }) => (
  <div className="fixed bottom-8 right-6 z-50 flex flex-col gap-6 items-center">
    <a 
      href="tel:0504-1477-0779"
      className="flex flex-col items-center group transition-all"
    >
      <div className="bg-[#FF6B00] w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center relative z-10 border-2 border-white">
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </div>
      <span className="mt-2 bg-[#FF6B00] text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg hover:bg-orange-600 transition-colors">
        0504-1477-0779
      </span>
    </a>
    <a 
      href="https://pf.kakao.com/_Jvxcxij" 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex flex-col items-center group transition-all"
    >
      <div className="bg-[#FEE500] w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center relative z-10 border-2 border-white">
        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/KakaoTalk_logo.svg" className="w-7 h-7" alt="kakao" />
      </div>
      <span className="mt-2 bg-[#FEE500] text-gray-900 text-xs font-black px-3 py-1.5 rounded-full shadow-lg hover:brightness-95 transition-all">
        @신차DC클럽
      </span>
    </a>
    <a 
      href="https://www.youtube.com/@Shincha-DC" 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex flex-col items-center group transition-all"
    >
      <div className="bg-[#FF0000] w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center relative z-10 border-2 border-white">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      </div>
      <span className="mt-2 bg-[#FF0000] text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg hover:bg-red-700 transition-colors">
        YouTube
      </span>
    </a>
  </div>
);

const App: React.FC = () => {
  const [cars, setCars] = useLocalStorage<Car[]>('sincha_cars_v1', INITIAL_CARS);
  const [importedCars, setImportedCars] = useLocalStorage<Car[]>('sincha_imported_cars_v1', INITIAL_IMPORTED_CARS);
  const [evCars, setEvCars] = useLocalStorage<Car[]>('sincha_ev_cars_v1', INITIAL_EV_CARS);
  const [lowCreditCars, setLowCreditCars] = useLocalStorage<Car[]>('sincha_low_credit_cars_v1', INITIAL_LOW_CREDIT_CARS);
  const [oneYearCars, setOneYearCars] = useLocalStorage<Car[]>('sincha_one_year_cars_v1', INITIAL_ONE_YEAR_CARS);
  
  // 상담 내역 State (Props 전달용 + LS 초기화)
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() => {
    try {
      const saved = localStorage.getItem(QUOTES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load quotes:", e);
      return [];
    }
  });

  const [config, setConfig] = useLocalStorage<SiteConfig>('sincha_config_v4', {
    brandName: '신차DC클럽',
    primaryColor: '#FF6B00',
    heroTitle: '그랜저·카니발 즉시출고 최저가 보장',
    heroSubtitle: '신차DC클럽만의 전 금융사 비교 견적으로 압도적인 할인 혜택을 경험하세요.',
    logoUrl: LOGO_URL,
    contactPhone: '0504-1477-0779', 
    contactEmail: 'ebirdrent@naver.com', 
    contactHours: '평일 09:00 - 18:30 (주말 휴무)',
    footerInfo: '© 2016 신차DC클럽. All Rights Reserved. 사업자등록번호: 130-47-01324 | 대표: 백승환'
  });

  const handleAddQuote = (quote: Omit<QuoteRequest, 'id' | 'status' | 'createdAt'>) => {
    const newQuote: QuoteRequest = {
      ...quote,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    // Critical: 반드시 최신 LS 데이터를 읽어서 추가해야 함 (동시성 보장)
    try {
        const saved = localStorage.getItem(QUOTES_KEY);
        const currentQuotes = saved ? JSON.parse(saved) : [];
        const updatedQuotes = [newQuote, ...currentQuotes];
        
        localStorage.setItem(QUOTES_KEY, JSON.stringify(updatedQuotes));
        setQuotes(updatedQuotes); // 로컬 상태 업데이트
        
        // 이벤트 발송 (Admin에서 감지)
        window.dispatchEvent(new Event('storage')); 
    } catch (e) {
        console.error("Save error:", e);
        // Fallback
        setQuotes(prev => [newQuote, ...prev]);
    }
  };

  return (
    <Router>
      <ScrollToHash />
      <div className="min-h-screen flex flex-col">
        <Navbar config={config} />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home cars={cars} importedCars={importedCars} evCars={evCars} onSubmitQuote={handleAddQuote} config={config} />} />
            <Route path="/info" element={<ServiceInfo />} />
            <Route path="/low-credit" element={<LowCredit cars={lowCreditCars} onSubmitQuote={handleAddQuote} />} />
            <Route path="/one-year" element={<OneYearRent cars={oneYearCars} onSubmitQuote={handleAddQuote} />} />
            <Route path="/admin" element={
                <Admin 
                  cars={cars} 
                  setCars={setCars} 
                  importedCars={importedCars}
                  setImportedCars={setImportedCars}
                  evCars={evCars}
                  setEvCars={setEvCars}
                  lowCreditCars={lowCreditCars}
                  setLowCreditCars={setLowCreditCars}
                  oneYearCars={oneYearCars}
                  setOneYearCars={setOneYearCars}
                  quotes={quotes} 
                  setQuotes={setQuotes}
                  config={config} 
                  setConfig={setConfig} 
                />
            } />
          </Routes>
        </main>
        <Footer config={config} />
        <FloatingButtons config={config} />
      </div>
    </Router>
  );
};

export default App;
