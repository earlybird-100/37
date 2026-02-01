
import React, { useState, useEffect } from 'react';
import { Car, SiteConfig } from '../types';

interface HomeProps {
  cars: Car[];
  importedCars: Car[];
  evCars: Car[];
  onSubmitQuote: (quote: any) => void;
  config: SiteConfig;
}

const Home: React.FC<HomeProps> = ({ cars, importedCars, evCars, onSubmitQuote, config }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    carName: '',
    serviceType: 'rental' as 'rental' | 'lease'
  });

  // 폼 제출 상태 관리 (idle: 대기, loading: 전송중, success: 완료)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeBrandTab, setActiveBrandTab] = useState('현대자동차');

  // 실시간 카운터 상태
  const [metrics, setMetrics] = useState({
    cumulative: 0,
    today: 0,
    partners: 0,
    satisfaction: 0
  });

  // 카운터 애니메이션 효과
  useEffect(() => {
    const duration = 2000; // 초기 카운팅 시간
    const steps = 60;
    const intervalTime = duration / steps;
    
    // [수정됨] 오늘의 견적 문의: 00:00 ~ 24:00 기준 1 ~ 70 사이 시간 비례 계산
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const currentMs = now.getTime();
    const msPassed = currentMs - startOfDay;
    const totalMsInDay = 86400000; // 24 * 60 * 60 * 1000
    
    // 하루 경과 비율(0~1)에 따라 1에서 70까지 매핑
    const calculatedToday = Math.floor(1 + (msPassed / totalMsInDay) * 69);
    
    // 최종 목표값 설정
    const targets = {
      cumulative: 15842,
      today: calculatedToday, // 시간 기반 계산값 적용
      partners: 24,
      satisfaction: 99
    };

    let currentStep = 0;
    let liveInterval: ReturnType<typeof setInterval>;

    // 1단계: 0부터 목표값까지 빠르게 증가
    const initialTimer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3); // Ease out cubic animation

      if (currentStep <= steps) {
        setMetrics({
          cumulative: Math.floor(targets.cumulative * easeOut),
          today: Math.floor(targets.today * easeOut),
          partners: Math.floor(targets.partners * easeOut),
          satisfaction: Math.floor(targets.satisfaction * easeOut)
        });
      } else {
        clearInterval(initialTimer);
        
        // 2단계: 목표값 도달 후 "라이브" 느낌을 위해 계속해서 조금씩 증가시킴
        liveInterval = setInterval(() => {
          setMetrics(prev => {
            // [수정됨] 최대 70을 넘지 않도록 조정하며 아주 가끔 증가
            const shouldIncrement = prev.today < 70 && Math.random() > 0.9; 
            const addQuote = shouldIncrement ? 1 : 0;
            
            const addCar = Math.random() > 0.7 ? 1 : 0;   // 30% 확률로 출고 증가
            return {
              ...prev,
              today: prev.today + addQuote,
              cumulative: prev.cumulative + addCar,
              partners: 24, // 고정
              satisfaction: 99 // 고정
            };
          });
        }, 5000); // 5초마다 업데이트 체크
      }
    }, intervalTime);

    return () => {
      clearInterval(initialTimer);
      if (liveInterval) clearInterval(liveInterval);
    };
  }, []);

  const slides = [
    {
      // [수정됨] 디 올 뉴 그랜저(GN7) 세레니티 화이트 펄 원본 직링크 사용 (안정성 강화)
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Hyundai_Grandeur_GN7_Calligraphy_Serenity_White_Pearl_%281%29.jpg",
      badge: "실시간 전 금융사 최저가 비교 시스템",
      brand: config.brandName,
      title: config.heroTitle,
      subtitle: config.heroSubtitle
    },
    {
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000",
      badge: "기다림 없는 빠른 출고 서비스",
      brand: config.brandName,
      title: "인기 차종 즉시출고 리스트 업데이트",
      subtitle: "그랜저, 쏘렌토, 카니발 등 계약 후 일주일 이내 인도 가능한 즉시출고 차량을 확인하세요."
    },
    {
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=2000",
      badge: "수입 명차 파격 할인 프로모션",
      brand: config.brandName,
      title: "BMW · 벤츠 · 아우디 최대 할인율 적용",
      subtitle: "수입차 공식 프로모션에 신차DC클럽만의 추가 혜택을 더해 전국 최저가를 실현했습니다."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.phone) {
      alert('이름과 연락처를 입력해주세요.');
      return;
    }

    // 전송 중 상태로 변경
    setSubmitStatus('loading');

    // 네트워크 지연 시뮬레이션 (1.5초) - 사용자가 처리되고 있음을 인지할 수 있도록 함
    await new Promise(resolve => setTimeout(resolve, 1500));

    // 실제 데이터 처리
    onSubmitQuote(formData);
    
    // 성공 상태로 변경 및 폼 초기화
    setSubmitStatus('success');
    setFormData({ customerName: '', phone: '', carName: '', serviceType: 'rental' });

    // 5초 후 다시 버튼을 원래대로 복구 (추가 신청 가능하도록)
    setTimeout(() => {
        setSubmitStatus('idle');
    }, 5000);
  };

  const filteredDomesticCars = cars.filter(car => {
    if (activeBrandTab === '르노/KGM/쉐보레') {
        return car.brand === '르노코리아' || car.brand === '쉐보레' || car.brand === 'KGM' || car.brand === 'KG모빌리티' || car.brand === '쌍용자동차';
    }
    return car.brand === activeBrandTab;
  });

  const PriceDisplay = ({ rental, lease, isDark = false, compact = false }: { rental: number, lease: number, isDark?: boolean, compact?: boolean }) => (
    <div className={`space-y-2 border-t ${compact ? 'pt-4' : 'pt-6'} ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
      <div className="flex justify-between items-center">
        <span className={`${isDark ? 'text-gray-500' : 'text-gray-400'} ${compact ? 'text-[10px]' : 'text-xs'} font-black uppercase tracking-tighter`}>월렌탈료</span>
        <div className="text-right">
          <span className={`${compact ? 'text-lg' : 'text-xl'} font-black text-[#FF6B00]`}>{rental.toLocaleString()}</span>
          <span className={`${compact ? 'text-[10px]' : 'text-xs'} font-bold ${isDark ? 'text-gray-400' : 'text-gray-900'} ml-0.5`}>원~</span>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className={`${isDark ? 'text-gray-500' : 'text-gray-400'} ${compact ? 'text-[10px]' : 'text-xs'} font-black uppercase tracking-tighter`}>월리스료</span>
        <div className="text-right">
          <span className={`${compact ? 'text-lg' : 'text-xl'} font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>{lease.toLocaleString()}</span>
          <span className={`${compact ? 'text-[10px]' : 'text-xs'} font-bold ${isDark ? 'text-gray-400' : 'text-gray-900'} ml-0.5`}>원~</span>
        </div>
      </div>
    </div>
  );

  const SectionDisclaimer = ({ isDark = false }: { isDark?: boolean }) => (
    <p className={`${isDark ? 'text-orange-500/80' : 'text-[#FF6B00]'} text-sm font-bold mt-4 animate-pulse`}>
      * 60개월 / 선수금 20% / 연간 2만km 기준
    </p>
  );

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[750px] md:h-[950px] flex items-center overflow-hidden bg-black">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'}`}
          >
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src={slide.image} 
                // [수정됨] 이미지 로딩 에러 시 대체 이미지(흰색 세단) 표시 기능 추가
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=2000";
                }}
                // [수정됨] 차량이 더 잘 보이도록 투명도 조정 (85%)
                className={`w-full h-full object-cover opacity-85 transform transition-transform duration-[6000ms] ease-out ${index === currentSlide ? 'scale-110' : 'scale-100'}`} 
                alt={`Hero Slide ${index}`} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>
            </div>
            
            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full h-full flex flex-col justify-center">
              <div className="max-w-4xl">
                <div className={`text-[#FF6B00] font-black text-xl md:text-2xl mb-4 tracking-tighter transition-all duration-700 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  {slide.brand}
                </div>
                <div className={`inline-flex items-center gap-2 bg-[#FF6B00] text-white px-5 py-1.5 rounded-full text-xs md:text-sm font-black mb-8 shadow-xl shadow-orange-600/30 transition-all duration-700 delay-100 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  {slide.badge}
                </div>
                <h1 className={`text-5xl md:text-[100px] font-black text-white mb-8 leading-[1] break-keep tracking-tighter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transition-all duration-700 delay-200 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  {slide.title}
                </h1>
                <p className={`text-lg md:text-2xl text-white/90 mb-12 font-semibold leading-relaxed break-keep max-w-2xl border-l-4 border-[#FF6B00] pl-6 transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  {slide.subtitle}
                </p>
                <div className={`flex flex-col sm:flex-row gap-5 transition-all duration-700 delay-400 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <button 
                    onClick={() => scrollToSection('quote')}
                    className="bg-[#FF6B00] text-white text-center px-12 py-5 rounded-2xl font-black text-xl hover:bg-white hover:text-[#FF6B00] transition-all transform hover:scale-105 shadow-2xl shadow-orange-600/40"
                  >
                    실시간 1분 견적 신청
                  </button>
                  <button 
                    onClick={() => scrollToSection('lineup')}
                    className="bg-white/10 backdrop-blur-md text-white text-center border-2 border-white/30 px-12 py-5 rounded-2xl font-black text-xl hover:bg-white hover:text-black transition-all transform hover:scale-105"
                  >
                    베스트 라인업
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-16 right-12 z-30 flex flex-col items-end gap-4">
          <div className="flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 transition-all duration-500 rounded-full ${index === currentSlide ? 'w-16 bg-[#FF6B00]' : 'w-6 bg-white/30 hover:bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Live Counter Section (New) */}
      <section className="bg-white border-b border-gray-100 py-10 md:py-16 shadow-lg relative z-20 -mt-10 md:-mt-20 mx-4 md:mx-auto max-w-7xl rounded-3xl md:rounded-[40px] flex items-center">
        <div className="w-full px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center divide-x divide-gray-100/0 md:divide-gray-100">
            {/* 누적 출고 */}
            <div className="flex flex-col items-center group">
              <span className="text-gray-400 font-bold text-sm md:text-base mb-2 uppercase tracking-wider">Cumulative</span>
              <div className="text-3xl md:text-5xl font-black text-gray-900 mb-1 group-hover:scale-110 transition-transform duration-300">
                {metrics.cumulative.toLocaleString()}
                <span className="text-[#FF6B00] text-xl md:text-2xl ml-1">+</span>
              </div>
              <span className="text-gray-600 font-bold text-sm">누적 출고 차량</span>
            </div>

            {/* 실시간 견적 */}
            <div className="flex flex-col items-center group">
              <span className="flex items-center gap-2 text-[#FF6B00] font-bold text-sm md:text-base mb-2 uppercase tracking-wider animate-pulse">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                Live Today
              </span>
              <div className="text-3xl md:text-5xl font-black text-gray-900 mb-1 group-hover:scale-110 transition-transform duration-300">
                {metrics.today.toLocaleString()}
                <span className="text-gray-300 text-xl md:text-2xl ml-1">건</span>
              </div>
              <span className="text-gray-600 font-bold text-sm">오늘의 견적 문의</span>
            </div>

            {/* 제휴사 */}
            <div className="flex flex-col items-center group">
              <span className="text-gray-400 font-bold text-sm md:text-base mb-2 uppercase tracking-wider">Partners</span>
              <div className="text-3xl md:text-5xl font-black text-gray-900 mb-1 group-hover:scale-110 transition-transform duration-300">
                {metrics.partners}
                <span className="text-gray-300 text-xl md:text-2xl ml-1">개</span>
              </div>
              <span className="text-gray-600 font-bold text-sm">공식 제휴 금융사</span>
            </div>

            {/* 만족도 */}
            <div className="flex flex-col items-center group">
              <span className="text-gray-400 font-bold text-sm md:text-base mb-2 uppercase tracking-wider">Satisfaction</span>
              <div className="text-3xl md:text-5xl font-black text-gray-900 mb-1 group-hover:scale-110 transition-transform duration-300">
                {metrics.satisfaction}
                <span className="text-[#FF6B00] text-xl md:text-2xl ml-1">%</span>
              </div>
              <span className="text-gray-600 font-bold text-sm">고객 만족도</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Detailed Section */}
      <section className="py-24 bg-white reveal">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24">
            <span className="text-[#FF6B00] font-black tracking-widest uppercase text-sm mb-4 block">Selection Guide</span>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">왜 <span className="text-[#FF6B00]">{config.brandName}</span>을 선택해야 할까요?</h2>
            <p className="text-gray-500 font-bold text-lg md:text-xl max-w-3xl mx-auto break-keep">
              국내 최저가 실현의 원리와 전문가의 차별화된 컨설팅을 경험하세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            {/* Reason 1: Price Principle */}
            <div className="group bg-gray-50 p-10 md:p-14 rounded-[50px] border border-gray-100 hover:border-orange-200 hover:bg-orange-50/30 transition-all duration-500">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg mb-8 text-4xl group-hover:scale-110 transition-transform">📉</div>
              <h3 className="text-2xl md:text-3xl font-black mb-8">어떻게 국내 최저가가<br/>가능한가요?</h3>
              <div className="space-y-6 text-gray-500 font-medium text-lg">
                <p className="flex items-start gap-4">
                  <span className="text-[#FF6B00] font-black text-xl">01</span>
                  <span>국내 24개 전 금융사 및 렌트사의 실시간 금리와 조건을 1초 만에 비교 분석하여 가장 유리한 조건을 찾아냅니다.</span>
                </p>
                <p className="flex items-start gap-4">
                  <span className="text-[#FF6B00] font-black text-xl">02</span>
                  <span>B2B 대량 구매 특판 유통 방식을 통해 개인이 접근할 수 없는 대리점 수수료 0%의 법인 특별 할인율을 적용합니다.</span>
                </p>
                <p className="flex items-start gap-4">
                  <span className="text-[#FF6B00] font-black text-xl">03</span>
                  <span>불필요한 오프라인 매장 유지비와 영업 마진을 제거하여 고객님께 돌아가는 혜택을 극대화했습니다.</span>
                </p>
              </div>
            </div>

            {/* Reason 2: Expertise */}
            <div className="group bg-gray-900 p-10 md:p-14 rounded-[50px] text-white shadow-2xl transition-all duration-500">
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center shadow-lg mb-8 text-4xl group-hover:scale-110 transition-transform">👔</div>
              <h3 className="text-2xl md:text-3xl font-black mb-8 text-[#FF6B00]">신차DC클럽을 믿고<br/>선택해야 하는 이유</h3>
              <div className="space-y-6 text-gray-400 font-medium text-lg">
                <p className="flex items-start gap-4">
                  <span className="text-[#FF6B00] font-black text-xl">01</span>
                  <span>10년 이상의 베테랑 카 매니저들이 고객님의 소득 수준과 신용 상황에 맞는 1:1 맞춤형 승인 플랜을 제공합니다.</span>
                </p>
                <p className="flex items-start gap-4">
                  <span className="text-[#FF6B00] font-black text-xl">02</span>
                  <span>까다로운 승인 절차도 신차DC클럽만의 노하우로 해결하며, 저신용자를 위한 전용 상품군을 상시 운영합니다.</span>
                </p>
                <p className="flex items-start gap-4">
                  <span className="text-[#FF6B00] font-black text-xl">03</span>
                  <span>단순 계약으로 끝나지 않습니다. 차량 인도부터 사고 처리, 만기 시 반납/인수 대행까지 완벽한 사후 관리를 책임집니다.</span>
                </p>
              </div>
            </div>
          </div>

          {/* New Section: Contract Inducement Points */}
          <div className="mt-24 pt-24 border-t border-gray-100">
            <div className="text-center mb-16">
              <div className="inline-block bg-[#FF6B00] text-white px-4 py-1.5 rounded-full text-xs font-black mb-6 tracking-widest uppercase">Service Guarantee</div>
              <h3 className="text-3xl md:text-5xl font-black mb-6">
                복잡한 절차는 없습니다<br/>
                <span className="text-[#FF6B00]">4가지 안심 보장 서비스</span>
              </h3>
              <p className="text-gray-500 text-lg">고객님은 운전만 하세요. 나머지는 신차DC클럽이 책임집니다.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: "💰",
                  title: "최저가 보상제",
                  desc: "타사 견적보다 비쌀 경우\n차액을 100% 보상해 드립니다.",
                  color: "bg-red-50 text-red-500"
                },
                {
                  icon: "🚀",
                  title: "무서류 퀵 심사",
                  desc: "복잡한 서류 제출 없이\n모바일 인증만으로 즉시 승인",
                  color: "bg-blue-50 text-blue-500"
                },
                {
                  icon: "🏠",
                  title: "전국 무료 탁송",
                  desc: "제주도, 도서 산간 어디든\n집 앞까지 안전하게 배송",
                  color: "bg-green-50 text-green-500"
                },
                {
                  icon: "👑",
                  title: "1:1 전담 케어",
                  desc: "계약부터 만기 반납까지\n전담 매니저 평생 배정",
                  color: "bg-purple-50 text-purple-500"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50 hover:-translate-y-2 transition-transform duration-300">
                  <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl mb-6`}>
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-black mb-3 text-gray-900">{item.title}</h4>
                  <p className="text-gray-500 text-sm whitespace-pre-line leading-relaxed font-bold">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <button 
                onClick={() => scrollToSection('quote')}
                className="bg-gray-900 text-white px-10 py-5 rounded-full font-black text-lg hover:bg-[#FF6B00] transition-colors shadow-xl"
              >
                안심 서비스 혜택받고 견적내기 →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Domestic Lineup Section */}
      <section id="lineup" className="py-32 bg-gray-50 reveal">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <span className="text-[#FF6B00] font-black tracking-widest uppercase text-sm mb-4 block">KOREAN BESTSELLERS</span>
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">계약후 3일내 즉시출고</h2>
          <SectionDisclaimer />
          
          <div className="flex flex-wrap justify-center gap-4 mt-12 mb-16">
            {['현대자동차', '기아자동차', '르노/KGM/쉐보레'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveBrandTab(tab)}
                className={`px-10 py-4 rounded-2xl font-black text-lg transition-all border-2 ${activeBrandTab === tab ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-xl shadow-orange-500/20' : 'bg-white text-gray-400 border-gray-100 hover:border-[#FF6B00] hover:text-[#FF6B00]'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredDomesticCars.length > 0 ? (
            filteredDomesticCars.map((car) => (
              <div key={car.id} className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:-translate-y-3">
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-5 left-5">
                    <span className="bg-gradient-to-r from-[#FF0000] to-[#FF6B00] text-white text-[11px] px-3 py-1.5 rounded-full font-black uppercase tracking-wider shadow-lg shadow-red-500/40">HOT DEAL 🔥</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-tighter">{car.brand}</div>
                  <h3 className="text-2xl font-black mb-6 h-12 line-clamp-2">{car.name}</h3>
                  <PriceDisplay rental={car.monthlyRentalPrice} lease={car.monthlyLeasePrice} />
                  <button 
                    onClick={() => {
                      setFormData({...formData, carName: car.name});
                      scrollToSection('quote');
                    }}
                    className="w-full mt-8 bg-gray-900 text-white py-5 rounded-2xl font-black hover:bg-[#FF6B00] transition-colors shadow-lg"
                  >
                    상담 신청하기
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-gray-400 font-bold">해당 카테고리의 차량이 준비 중입니다.</div>
          )}
        </div>
      </section>

      {/* EV Lineup Section - [수정됨] id="promotions" 추가 */}
      <section id="promotions" className="py-32 bg-gray-900 reveal relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 text-center mb-20 relative z-10">
          <div className="inline-block bg-orange-500/20 text-orange-500 px-4 py-1.5 rounded-full text-xs font-black mb-6 tracking-widest uppercase border border-orange-500/30 animate-pulse">Electric Vehicle</div>
          <h2 className="text-4xl md:text-7xl font-black mb-4 tracking-tighter text-white">수입/국산 인기 <span className="text-[#FF6B00]">전기차(EV)</span></h2>
          <SectionDisclaimer isDark={true} />
          <p className="text-gray-400 font-bold text-xl max-w-2xl mx-auto break-keep mt-8">
            최대 보조금 적용 및 세제 혜택을 반영한 실시간 전기차 특판 견적입니다.
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
          {evCars.map((car) => (
            <div key={car.id} className="bg-white/5 backdrop-blur-sm rounded-[40px] overflow-hidden border border-white/10 hover:border-[#FF6B00]/50 transition-all duration-500 group hover:-translate-y-3">
              <div className="relative h-64 overflow-hidden bg-gray-800">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                <div className="absolute top-5 right-5">
                  <span className="bg-[#FF6B00] text-white text-[10px] px-3 py-1.5 rounded-full font-black uppercase tracking-wider shadow-lg">EV SPECIAL</span>
                </div>
              </div>
              <div className="p-8">
                <div className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-tighter">{car.brand}</div>
                <h3 className="text-2xl font-black text-white mb-6 h-12 line-clamp-2">{car.name}</h3>
                <PriceDisplay rental={car.monthlyRentalPrice} lease={car.monthlyLeasePrice} isDark={true} />
                <button 
                  onClick={() => {
                    setFormData({...formData, carName: car.name});
                    scrollToSection('quote');
                  }}
                  className="w-full mt-8 bg-[#FF6B00] text-white py-5 rounded-2xl font-black hover:bg-white hover:text-black transition-all shadow-lg shadow-orange-500/20"
                >
                  보조금 포함 견적 받기
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Imported Cars Section */}
      <section className="py-32 bg-white reveal">
        <div className="max-w-7xl mx-auto px-4 text-center mb-20">
          <div className="inline-block bg-orange-100 text-[#FF6B00] px-4 py-1.5 rounded-full text-xs font-black mb-6 tracking-widest uppercase">Imported Premium</div>
          <h2 className="text-4xl md:text-7xl font-black mb-4 tracking-tighter">인기 수입차 라인업</h2>
          <SectionDisclaimer />
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {importedCars.map((car) => (
            <div key={car.id} className="relative group overflow-hidden rounded-[32px] bg-gray-50 border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:border-[#FF6B00]/30">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                    <p className="text-white text-xs font-black uppercase mb-1 tracking-widest">{car.brand}</p>
                    <h4 className="text-white text-xl font-black mb-4">{car.name}</h4>
                    <button onClick={() => { setFormData({...formData, carName: car.name}); scrollToSection('quote'); }} className="bg-[#FF6B00] text-white py-3 rounded-xl font-black text-sm">특별 혜택 확인</button>
                </div>
              </div>
              <div className="p-6">
                <span className="text-[10px] font-black text-gray-400 tracking-wider uppercase mb-1 block">{car.brand}</span>
                <h3 className="text-lg font-black text-gray-900 mb-6">{car.name}</h3>
                <PriceDisplay rental={car.monthlyRentalPrice} lease={car.monthlyLeasePrice} compact={true} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Benefits Section - New Independent Section */}
      <section className="py-32 bg-gray-50 reveal overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <span className="text-[#FF6B00] font-black tracking-widest uppercase text-sm mb-4 block">Exclusive Benefits</span>
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-tight">계약 시 제공되는<br/><span className="text-[#FF6B00]">프리미엄 혜택</span></h2>
              <p className="text-gray-500 font-bold text-lg mb-10 break-keep">
                신차DC클럽에서 계약하시는 모든 고객님께 신차 출고 필수 패키지를 무상으로 지원해 드립니다. 최상의 컨디션으로 차량을 인도받으세요.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: "✨", title: "최고급 열차단 틴팅", desc: "정품 브랜드 썬팅 무상 시공" },
                  { icon: "📹", title: "고화질 블랙박스", desc: "전후방 2채널 Full HD 장착" },
                  { icon: "🧶", title: "프리미엄 코일매트", desc: "차량 맞춤형 고퀄리티 매트" },
                  { icon: "🛡️", title: "PPF 필름 시공", desc: "생활 스크래치 방지 보호 필름" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <h4 className="font-black text-gray-900">{item.title}</h4>
                      <p className="text-gray-400 text-xs font-bold">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-square bg-gradient-to-br from-[#FF6B00] to-orange-300 rounded-[60px] transform rotate-3 absolute inset-0 opacity-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800" 
                alt="Premium Car Delivery" 
                className="rounded-[60px] shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-[32px] shadow-2xl z-20 hidden md:block border border-gray-100">
                <div className="text-[#FF6B00] font-black text-4xl mb-2">100%</div>
                <div className="text-gray-900 font-black">만족 보장 혜택</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="py-32 bg-gray-900 relative overflow-hidden reveal">
        <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 text-white text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">가장 정확한 견적,<br/>지금 확인하세요.</h2>
            <div className="space-y-4 opacity-70 font-medium">
                <p>✔️ 초기 비용 0원 선택 가능</p>
                <p>✔️ 전 금융사 실시간 비교</p>
                <p>✔️ 무심사 즉시 출고 차량 보유</p>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg bg-white p-10 md:p-14 rounded-[50px]">
            <h3 className="text-3xl font-black mb-10 text-center">실시간 상담 신청</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" value={formData.customerName} onChange={(e) => setFormData({...formData, customerName: e.target.value})} placeholder="성함" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none outline-none font-bold focus:ring-2 focus:ring-[#FF6B00]" />
              <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="연락처" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none outline-none font-bold focus:ring-2 focus:ring-[#FF6B00]" />
              <input type="text" value={formData.carName} onChange={(e) => setFormData({...formData, carName: e.target.value})} placeholder="희망 차종" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none outline-none font-bold focus:ring-2 focus:ring-[#FF6B00]" />
              <div className="flex gap-4">
                <button type="button" onClick={() => setFormData({...formData, serviceType: 'rental'})} className={`flex-1 py-4 rounded-2xl font-black ${formData.serviceType === 'rental' ? 'bg-[#FF6B00] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>장기렌트</button>
                <button type="button" onClick={() => setFormData({...formData, serviceType: 'lease'})} className={`flex-1 py-4 rounded-2xl font-black ${formData.serviceType === 'lease' ? 'bg-[#FF6B00] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>리스</button>
              </div>
              <button 
                type="submit" 
                disabled={submitStatus !== 'idle'}
                className={`w-full py-6 rounded-2xl font-black text-xl transition-all shadow-xl flex items-center justify-center gap-2
                  ${submitStatus === 'idle' ? 'bg-gray-900 text-white hover:bg-black' : ''}
                  ${submitStatus === 'loading' ? 'bg-gray-500 text-white cursor-wait' : ''}
                  ${submitStatus === 'success' ? 'bg-green-500 text-white cursor-default scale-[1.02] shadow-green-500/30' : ''}
                `}
              >
                {submitStatus === 'idle' && "무료 견적서 받기"}
                {submitStatus === 'loading' && (
                    <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>전송 중...</span>
                    </>
                )}
                {submitStatus === 'success' && (
                    <>
                        <span>✅</span>
                        <span>신청완료! 담당자가 곧 연락드립니다</span>
                    </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
