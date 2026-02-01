
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Car } from '../types';

interface OneYearRentProps {
  cars?: Car[];
  onSubmitQuote?: (quote: any) => void;
}

const OneYearRent: React.FC<OneYearRentProps> = ({ cars = [], onSubmitQuote }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    carName: '',
    serviceType: 'rental' as 'rental' | 'lease'
  });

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
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[550px] flex items-center bg-white overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-orange-50 hidden md:block rounded-l-[100px]"></div>
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div>
            <div className="inline-block bg-gray-900 text-white px-4 py-1.5 rounded-full text-sm font-black mb-6 tracking-widest uppercase">Smart Mobility</div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight tracking-tighter">
              딱 <span className="text-[#FF6B00]">1년</span>만 타는<br/>
              완전한 새 차
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed font-medium">
              4년 계약은 부담스럽고, 중고 렌트는 싫으신가요?<br/>
              월 렌터카보다 30% 저렴하게, 12개월 신차 렌트를 만나보세요.
            </p>
            <button 
              onClick={scrollToQuote} 
              className="inline-block bg-gray-900 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-[#FF6B00] transition-all shadow-xl"
            >
              12개월 견적 알아보기
            </button>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000" 
              alt="Bright Car" 
              className="w-full rounded-[40px] shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-lg animate-bounce">
              <div className="text-[#FF6B00] font-black text-2xl">NEW CAR</div>
              <div className="font-bold text-gray-600">누적 주행거리 0km</div>
            </div>
          </div>
        </div>
      </section>

      {/* 1 Year Vehicle Lineup Section (Added) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[#FF6B00] font-black tracking-widest uppercase text-sm mb-4 block">12-Month Contract</span>
            <h2 className="text-4xl md:text-5xl font-black mb-6">1년 렌트 추천 차량</h2>
            <p className="text-xl text-gray-500">
              비닐도 뜯지 않은 완전 신차를 1년 단위로 자유롭게 이용하세요.<br/>
              <span className="text-sm text-orange-500 font-bold mt-2 inline-block">* 즉시 출고 가능 / 보증금 조절 가능</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div key={car.id} className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 hover:-translate-y-2">
                <div className="relative h-60 overflow-hidden bg-gray-100">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-5 left-5">
                    <span className="bg-[#FF6B00] text-white text-[10px] px-3 py-1.5 rounded-full font-black uppercase tracking-wider shadow-lg">12개월 약정</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-tighter">{car.brand}</div>
                  <h3 className="text-2xl font-black mb-4">{car.name}</h3>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {car.tags && car.tags.map((tag, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg text-[10px] font-bold">#{tag}</span>
                    ))}
                  </div>

                  {/* Price */}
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
                    현재 등록된 1년 렌트 차량이 없습니다. 관리자 페이지에서 차량을 등록해주세요.
                </div>
            )}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">왜 '1년 신차렌트'인가요?</h2>
            <p className="text-gray-500 text-lg">기존 장기렌트와 월 렌트의 단점은 버리고 장점만 모았습니다.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr>
                  <th className="p-6 bg-gray-50 rounded-tl-3xl text-gray-500 font-bold">구분</th>
                  <th className="p-6 bg-gray-50 text-gray-500 font-bold">일반 장기렌트</th>
                  <th className="p-6 bg-gray-50 text-gray-500 font-bold">월 렌터카</th>
                  <th className="p-6 bg-[#FF6B00] text-white rounded-t-3xl font-black text-xl shadow-lg relative -top-2">신차DC클럽 1년 렌트</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-6 border-b font-bold">계약 기간</td>
                  <td className="p-6 border-b text-gray-500">36 ~ 60개월 (부담)</td>
                  <td className="p-6 border-b text-gray-500">1개월 단위 (짧음)</td>
                  <td className="p-6 border-b border-l-2 border-r-2 border-orange-100 font-black text-gray-900 bg-orange-50/10">딱 12개월 (최적)</td>
                </tr>
                <tr>
                  <td className="p-6 border-b font-bold">차량 상태</td>
                  <td className="p-6 border-b text-gray-500">신차</td>
                  <td className="p-6 border-b text-gray-500">중고차 (복불복)</td>
                  <td className="p-6 border-b border-l-2 border-r-2 border-orange-100 font-black text-gray-900 bg-orange-50/10">100% 비닐도 안 뜯은 신차</td>
                </tr>
                <tr>
                  <td className="p-6 border-b font-bold">가격 경쟁력</td>
                  <td className="p-6 border-b text-gray-500">저렴함</td>
                  <td className="p-6 border-b text-gray-500">매우 비쌈</td>
                  <td className="p-6 border-b border-l-2 border-r-2 border-orange-100 font-black text-gray-900 bg-orange-50/10">월 렌트 대비 30% 저렴</td>
                </tr>
                <tr>
                  <td className="p-6 rounded-bl-3xl font-bold">위약금</td>
                  <td className="p-6 border-b text-gray-500">중도 해지 시 폭탄</td>
                  <td className="p-6 border-b text-gray-500">없음</td>
                  <td className="p-6 rounded-br-3xl border-l-2 border-r-2 border-b-2 border-orange-100 font-black text-gray-900 bg-orange-50/10">1년 후 자유 반납</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Target Audience Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-black text-center mb-16">이런 분들께 <span className="text-[#FF6B00]">강력 추천</span>합니다</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { icon: "✈️", title: "단기 체류/파견", desc: "1년 정도 한국에 머무시는 주재원, 유학생 분들" },
                    { icon: "📅", title: "신차 대기 고객", desc: "주문한 차량이 나올 때까지 1년 정도 탈 차가 필요하신 분" },
                    { icon: "🆕", title: "싫증을 잘 내는 분", desc: "3~4년 약정은 지겹고, 매년 새 차로 바꿔 타고 싶으신 분" },
                    { icon: "🏢", title: "법인 비용 처리", desc: "단기 프로젝트용 업무 차량이 필요하신 사업자 분들" }
                ].map((item, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{item.icon}</div>
                        <h3 className="text-xl font-black mb-2 text-gray-900">{item.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="py-20 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-black mb-4">지금 바로<br/>신차를 선점하세요</h2>
                <p className="text-gray-400 mb-8 text-lg">
                    1년 렌트 상품은 인기 차종 위주로 한정 수량 운영되므로<br/>
                    재고가 빠르게 소진될 수 있습니다.
                </p>
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
                    <ul className="text-left space-y-3">
                        <li className="flex items-center gap-2"><span className="text-[#FF6B00]">✓</span> <span>초기 비용 조절 가능 (보증금 0%~)</span></li>
                        <li className="flex items-center gap-2"><span className="text-[#FF6B00]">✓</span> <span>즉시 출고 가능 재고 보유</span></li>
                        <li className="flex items-center gap-2"><span className="text-[#FF6B00]">✓</span> <span>만기 시 간편한 반납 절차</span></li>
                    </ul>
                </div>
            </div>
            
            <div className="flex-1 w-full bg-white text-gray-900 p-8 rounded-[32px] shadow-2xl">
                 <h3 className="text-2xl font-black mb-6 text-center">1년 렌트 간편 견적</h3>
                 <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="text" 
                        value={formData.customerName} 
                        onChange={(e) => setFormData({...formData, customerName: e.target.value})} 
                        placeholder="성함" 
                        className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 font-bold focus:ring-2 focus:ring-[#FF6B00] outline-none" 
                    />
                    <input 
                        type="tel" 
                        value={formData.phone} 
                        onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                        placeholder="연락처" 
                        className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 font-bold focus:ring-2 focus:ring-[#FF6B00] outline-none" 
                    />
                    <input 
                        type="text" 
                        value={formData.carName} 
                        onChange={(e) => setFormData({...formData, carName: e.target.value})} 
                        placeholder="관심 차종 (예: 아반떼)" 
                        className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 font-bold focus:ring-2 focus:ring-[#FF6B00] outline-none" 
                    />
                    
                    <button 
                        type="submit" 
                        disabled={submitStatus !== 'idle'}
                        className={`w-full py-4 rounded-xl font-black text-lg transition-all shadow-lg flex items-center justify-center gap-2
                        ${submitStatus === 'idle' ? 'bg-[#FF6B00] text-white hover:bg-[#e55a00]' : ''}
                        ${submitStatus === 'loading' ? 'bg-gray-400 text-white cursor-wait' : ''}
                        ${submitStatus === 'success' ? 'bg-green-500 text-white cursor-default' : ''}
                        `}
                    >
                        {submitStatus === 'idle' && "상담 신청하기"}
                        {submitStatus === 'loading' && "전송 중..."}
                        {submitStatus === 'success' && "신청 완료!"}
                    </button>
                 </form>
            </div>
        </div>
      </section>
    </div>
  );
};

export default OneYearRent;
