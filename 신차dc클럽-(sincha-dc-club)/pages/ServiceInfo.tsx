
import React from 'react';

const ServiceInfo: React.FC = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black mb-6">장기렌트 vs 리스</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">나에게 맞는 자동차 이용 방식은 무엇일까요? 한눈에 비교해보세요.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-gray-50 p-10 rounded-[40px] border border-gray-100">
            <h2 className="text-3xl font-black text-[#FF6B00] mb-8">신차 장기렌트</h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">보험료/세금 포함</h4>
                  <p className="text-gray-500">월 렌트료에 모든 비용이 포함되어 있어 추가 지출이 없습니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">사고 시 할증 없음</h4>
                  <p className="text-gray-500">보험 할증 걱정 없이 정해진 면책금만 부담하면 됩니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-500 flex-shrink-0 mt-1 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">신용도 영향 최소화</h4>
                  <p className="text-gray-500">대출로 잡히지 않아 신용도 하락이나 DSR 규제에서 자유롭습니다.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-gray-900 p-10 rounded-[40px] text-white shadow-2xl">
            <h2 className="text-3xl font-black text-white mb-8">오토 리스</h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#FF6B00] flex-shrink-0 mt-1 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">일반 번호판 사용</h4>
                  <p className="text-gray-400">하, 허, 호 가 아닌 일반 자가용 번호판을 사용합니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#FF6B00] flex-shrink-0 mt-1 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">보험 경력 유지</h4>
                  <p className="text-gray-400">본인 명의의 자동차 보험을 가입하여 보험 경력을 유지할 수 있습니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#FF6B00] flex-shrink-0 mt-1 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">감가 걱정 없는 만기 반납</h4>
                  <p className="text-gray-400">만기 시 반납, 인수, 재리스 중 자유롭게 선택 가능합니다.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-6 text-left font-black border-b">구분</th>
                <th className="p-6 text-left font-black border-b text-[#FF6B00]">장기렌트</th>
                <th className="p-6 text-left font-black border-b">리스</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-6 border-b font-bold">번호판</td>
                <td className="p-6 border-b">하, 허, 호 (렌트전용)</td>
                <td className="p-6 border-b">일반 번호판</td>
              </tr>
              <tr>
                <td className="p-6 border-b font-bold">보험</td>
                <td className="p-6 border-b">렌트사 보험 (사고 할증 無)</td>
                <td className="p-6 border-b">이용자 개인 보험 (경력 인정)</td>
              </tr>
              <tr>
                <td className="p-6 border-b font-bold">주행거리</td>
                <td className="p-6 border-b">무제한 설정 가능</td>
                <td className="p-6 border-b">연간 주행거리 제한 (보통 2~3만km)</td>
              </tr>
              <tr>
                <td className="p-6 border-b font-bold">자산 부채</td>
                <td className="p-6 border-b">자산/부채 불포함</td>
                <td className="p-6 border-b">금융리스의 경우 부채로 인식</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ServiceInfo;
