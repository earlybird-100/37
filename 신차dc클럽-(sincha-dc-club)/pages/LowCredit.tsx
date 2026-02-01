
import React, { useState } from 'react';
import { Car } from '../types';

interface LowCreditProps {
  cars: Car[];
  onSubmitQuote?: (quote: any) => void;
}

const LowCredit: React.FC<LowCreditProps> = ({ cars, onSubmitQuote }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    carName: '',
    serviceType: 'rental' as 'rental' | 'lease'
  });

  // 폼 제출 상태 관리
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = 'quote';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.phone) {
      alert('이름과 연락처를 입력해주세요.');
      return;
    }

    setSubmitStatus('loading');
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (onSubmitQuote) {
        onSubmitQuote(formData);
    }
    
    setSubmitStatus('success');
    setFormData({ customerName: '', phone: '', carName: '', serviceType: 'rental' });
    
    setTimeout(() => {
        setSubmitStatus('idle');
    }, 5000);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Car Dark" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="inline-block bg-[#FF6B00] text-white px-4 py-1.5 rounded-full text-sm font-black mb-6 tracking-widest uppercase animate-pulse">Low Credit Solutions</div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            타사에서 거절되셨나요?<br/>
            신차DC클럽은 <span className="text-[#FF6B00]">승인</span>입니다.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-medium">
            신용 점수 7, 8, 9, 10등급도 문제없습니다. <br/>
            국내 유일 <strong>자체 심사 예외 승인 시스템</strong>으로 고객님의 신차 출고를 책임집니다.
          </p>
          <button 
            onClick={scrollToQuote} 
            className="inline-block bg-[#FF6B00] text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-white hover:text-[#FF6B00] transition-all transform hover:scale-105 shadow-2xl shadow-orange-600/40"
          >
            내 승인 한도 조회하기
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 text-center">
              <div className="text-5xl font-black text-gray-900 mb-2">99<span className="text-[#FF6B00] text-3xl">%</span></div>
              <p className="text-gray-500 font-bold">최근 3개월 승인률</p>
            </div>
            <div className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 text-center">
              <div className="text-5xl font-black text-gray-900 mb-2">0<span className="text-[#FF6B00] text-3xl">원</span></div>
              <p className="text-gray-500 font-bold">초기 비용 없이 진행 가능</p>
            </div>
            <div className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 text-center">
              <div className="text-5xl font-black text-gray-900 mb-2">7<span className="text-[#FF6B00] text-3xl">일</span></div>
              <p className="text-gray-500 font-bold">즉시 출고 평균 소요 기간</p>
            </div>
          </div>
        </div>
      </section>

      {/* Low Credit Vehicle Lineup Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[#FF6B00] font-black tracking-widest uppercase text-sm mb-4 block">Special Approval Lineup</span>
            <h2 className="text-4xl md:text-5xl font-black mb-6">저신용 특판 추천 차량</h2>
            <p className="text-xl text-gray-500">
              신용 조회 없이 자체 심사로 즉시 출고 가능한 베스트 라인업입니다.<br/>
              <span className="text-sm text-orange-500 font-bold mt-2 inline-block">* 만 26세 이상, 운전경력 1년 이상 누구나 가능</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div key={car.id} className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:-translate-y-2">
                <div className="relative h-60 overflow-hidden bg-gray-100">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-5 left-5">
                    <span className="bg-[#FF6B00] text-white text-[10px] px-3 py-1.5 rounded-full font-black uppercase tracking-wider shadow-lg">예외승인</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-tighter">{car.brand}</div>
                  <h3 className="text-2xl font-black mb-4">{car.name}</h3>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {car.tags && car.tags.map((tag, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg text-[10px] font-bold">#{tag}</span>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-gray-100 pt-4">
                    <div className="flex justify-between items-end">
                      <span className="text-gray-400 text-xs font-black uppercase tracking-tighter mb-1">월 예상 납입금</span>
                      <div className="text-right">
                        <span className="text-xl font-black text-[#FF6B00]">{car.monthlyRentalPrice.toLocaleString()}</span>
                        <span className="text-xs font-bold text-gray-900 ml-0.5">원~</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                        setFormData({...formData, carName: car.name});
                        scrollToQuote();
                    }}
                    className="w-full mt-6 bg-gray-900 text-white py-4 rounded-2xl font-black hover:bg-[#FF6B00] transition-colors shadow-lg text-sm"
                  >
                    가능 여부 조회하기
                  </button>
                </div>
              </div>
            ))}
            {cars.length === 0 && (
                <div className="col-span-full py-20 text-center text-gray-400 font-bold">
                    현재 등록된 특판 차량이 없습니다. 관리자 페이지에서 차량을 등록해주세요.
                </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content (Why Choose Us) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">왜 신차DC클럽에서만 가능할까요?</h2>
            <p className="text-xl text-gray-500">일반 렌트사와는 접근 방식부터 다릅니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border-l-8 border-[#FF6B00]">
                <h3 className="text-xl font-black mb-3 text-gray-900">독자적인 자체 예외 심사</h3>
                <p className="text-gray-600 leading-relaxed">
                  일반적인 금융사 전산 심사가 아닌, 신차DC클럽만의 자체 기준을 적용하여 소득 증빙이 어렵거나 연체 이력이 있어도 실사용 능력 위주로 심사합니다.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border-l-8 border-gray-900">
                <h3 className="text-xl font-black mb-3 text-gray-900">저신용 전용 특판 차량 보유</h3>
                <p className="text-gray-600 leading-relaxed">
                  저신용 고객님들을 위해 미리 선구매해둔 전용 재고를 운영하여, 복잡한 심사 대기 없이 즉시 출고가 가능합니다.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border-l-8 border-[#FF6B00]">
                <h3 className="text-xl font-black mb-3 text-gray-900">개인회생 / 파산면책자 OK</h3>
                <p className="text-gray-600 leading-relaxed">
                  신용회복 중이거나 파산 면책을 받으신 분들도 정상적인 경제 활동을 하고 계시다면 충분히 승인이 가능합니다.
                </p>
              </div>
            </div>
            <div className="relative h-[600px] rounded-[40px] overflow-hidden shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000" 
                alt="Consultation" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-10 text-white">
                <div className="text-[#FF6B00] font-black text-lg mb-2">SUCCESS STORY</div>
                <blockquote className="text-2xl font-bold leading-relaxed mb-4">
                  "타사 5곳에서 거절당하고 포기했었는데, 신차DC클럽에서 무보증으로 그랜저를 출고했습니다. 정말 감사합니다."
                </blockquote>
                <div className="font-medium opacity-70">- 김** 고객님 (신용 8등급, 개인회생 중)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Quote Form Section */}
       <section id="quote" className="py-32 bg-gray-900 relative overflow-hidden">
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
            <h3 className="text-3xl font-black mb-10 text-center">저신용 상담 신청</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" value={formData.customerName} onChange={(e) => setFormData({...formData, customerName: e.target.value})} placeholder="성함" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none outline-none font-bold focus:ring-2 focus:ring-[#FF6B00]" />
              <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="연락처" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none outline-none font-bold focus:ring-2 focus:ring-[#FF6B00]" />
              <input type="text" value={formData.carName} onChange={(e) => setFormData({...formData, carName: e.target.value})} placeholder="희망 차종" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none outline-none font-bold focus:ring-2 focus:ring-[#FF6B00]" />
              
              <button 
                type="submit" 
                disabled={submitStatus !== 'idle'}
                className={`w-full py-6 rounded-2xl font-black text-xl transition-all shadow-xl flex items-center justify-center gap-2
                  ${submitStatus === 'idle' ? 'bg-gray-900 text-white hover:bg-black' : ''}
                  ${submitStatus === 'loading' ? 'bg-gray-500 text-white cursor-wait' : ''}
                  ${submitStatus === 'success' ? 'bg-green-500 text-white cursor-default scale-[1.02] shadow-green-500/30' : ''}
                `}
              >
                {submitStatus === 'idle' && "무료 상담 신청하기"}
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

export default LowCredit;
