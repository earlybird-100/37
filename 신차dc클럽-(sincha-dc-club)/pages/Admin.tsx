
import React, { useState, useRef, useEffect } from 'react';
import { Car, QuoteRequest, SiteConfig } from '../types';
import { Logo } from '../App';
import { QUOTES_KEY, ALERT_SOUND_URL } from '../constants';

interface AdminProps {
  cars: Car[];
  setCars: React.Dispatch<React.SetStateAction<Car[]>>;
  importedCars: Car[];
  setImportedCars: React.Dispatch<React.SetStateAction<Car[]>>;
  evCars: Car[];
  setEvCars: React.Dispatch<React.SetStateAction<Car[]>>;
  lowCreditCars: Car[];
  setLowCreditCars: React.Dispatch<React.SetStateAction<Car[]>>;
  oneYearCars: Car[];
  setOneYearCars: React.Dispatch<React.SetStateAction<Car[]>>;
  quotes: QuoteRequest[]; 
  setQuotes: React.Dispatch<React.SetStateAction<QuoteRequest[]>>; 
  config: SiteConfig;
  setConfig: React.Dispatch<React.SetStateAction<SiteConfig>>;
}

type CarCategory = 'hyundai' | 'kia' | 'renault_chevrolet' | 'imported' | 'ev' | 'low_credit' | 'one_year';

const Admin: React.FC<AdminProps> = ({ cars, setCars, importedCars, setImportedCars, evCars, setEvCars, lowCreditCars, setLowCreditCars, oneYearCars, setOneYearCars, quotes: _unusedQuotes, setQuotes, config, setConfig }) => {
  // 로그인 상태 관리
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // 비밀번호 관리
  const [storedPassword, setStoredPassword] = useState(() => {
    return localStorage.getItem('sincha_admin_pwd') || '1234';
  });

  const [pwdForm, setPwdForm] = useState({ current: '', new: '', confirm: '' });

  const [activeTab, setActiveTab] = useState<'quotes' | 'cars' | 'settings'>('quotes');
  const [carCategory, setCarCategory] = useState<CarCategory>('hyundai');
  const [newCar, setNewCar] = useState<Partial<Car>>({
    name: '', brand: '', monthlyRentalPrice: 0, monthlyLeasePrice: 0, image: '', tags: []
  });
  
  const [localConfig, setLocalConfig] = useState<SiteConfig>(config);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const logoFileInputRef = useRef<HTMLInputElement>(null);
  
  // 이미지 수정용 State
  const [editingCarId, setEditingCarId] = useState<string | null>(null);
  const [tempEditImage, setTempEditImage] = useState<string>('');

  // [New] 텍스트 정보 수정용 State
  const [textEditingId, setTextEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<{name: string, rental: number, lease: number}>({ name: '', rental: 0, lease: 0 });
  
  const [storageUsage, setStorageUsage] = useState(0); 

  // [핵심] 독립적 데이터 관리 State
  const [localQuotes, setLocalQuotes] = useState<QuoteRequest[]>([]);

  // 알림 관련
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(false);
  const [toastMessage, setToastMessage] = useState<{show: boolean, text: string, type: 'info'|'success'}>({
    show: false, text: '', type: 'info'
  });
  
  const safeQuotes = Array.isArray(localQuotes) ? localQuotes : [];
  const prevQuotesLengthRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 세션 확인
  useEffect(() => {
    const sessionAuth = sessionStorage.getItem('isAdminAuthenticated');
    if (sessionAuth === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  // [수정] 오디오 객체 초기화 (URL 사용)
  useEffect(() => {
    audioRef.current = new Audio(ALERT_SOUND_URL);
    audioRef.current.volume = 1.0;
  }, []);

  // [핵심 로직] 데이터 폴링 (1초마다 + 포커스 시 + 가시성 변경 시)
  const refreshLocalQuotes = () => {
    try {
        const saved = localStorage.getItem(QUOTES_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                setLocalQuotes(parsed);
                return parsed;
            }
        }
        setLocalQuotes([]);
        return [];
    } catch(e) {
        console.error("Admin refresh error:", e);
        return [];
    }
  };

  useEffect(() => {
    refreshLocalQuotes();

    const onFocus = () => refreshLocalQuotes();
    const onStorage = () => refreshLocalQuotes();

    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onStorage);
    document.addEventListener("visibilitychange", onFocus);
    
    // 1초 간격 폴링
    const interval = setInterval(refreshLocalQuotes, 1000);

    return () => {
        window.removeEventListener('focus', onFocus);
        window.removeEventListener('storage', onStorage);
        document.removeEventListener("visibilitychange", onFocus);
        clearInterval(interval);
    };
  }, []);

  const showToast = (text: string, type: 'info' | 'success' = 'info') => {
    setToastMessage({ show: true, text, type });
    setTimeout(() => {
      setToastMessage(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  const playNotification = async () => {
    if (audioRef.current) {
        try {
            audioRef.current.currentTime = 0;
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Audio play prevented:", error);
                });
            }
        } catch (e) {
            console.error("Audio play failed", e);
        }
    }
  };

  const testNotification = () => {
    playNotification();
    showToast("🔔 알림음 테스트 중...", 'success');
  };

  // 실시간 알림 로직
  useEffect(() => {
    const currentLength = safeQuotes.length;
    
    // 이전보다 개수가 늘어났을 때 (새 견적)
    if (isLoggedIn && currentLength > prevQuotesLengthRef.current) {
        const latestQuote = safeQuotes[0];
        playNotification();

        if (latestQuote) {
            showToast(`새로운 견적 요청이 도착했습니다! (${latestQuote.customerName}님)`, 'success');
            
            // 타이틀 깜빡임
            const originalTitle = document.title;
            let blinkCount = 0;
            const blinkInterval = setInterval(() => {
                document.title = blinkCount % 2 === 0 
                    ? `🔔 신규 견적! - ${latestQuote.customerName}` 
                    : "신차DC클럽 Admin";
                blinkCount++;
                if (blinkCount > 6) { 
                    clearInterval(blinkInterval);
                    document.title = originalTitle;
                }
            }, 500);
        }
    }
    prevQuotesLengthRef.current = currentLength;
  }, [safeQuotes.length, isLoggedIn]);

  useEffect(() => {
    if (!hasUnsavedChanges) {
      setLocalConfig(config);
    }
  }, [config, hasUnsavedChanges]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      let total = 0;
      for (let x in localStorage) {
        if (localStorage.hasOwnProperty(x)) {
          total += ((localStorage[x].length * 2) / 1024 / 1024);
        }
      }
      setStorageUsage(total);
    }
  }, [cars, importedCars, evCars, lowCreditCars, oneYearCars, config, localQuotes]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === storedPassword) {
      setIsLoggedIn(true);
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      setLoginError('');
      setTimeout(refreshLocalQuotes, 100);
    } else {
      setLoginError('아이디 또는 비밀번호가 올바르지 않습니다.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('isAdminAuthenticated');
    setUsername('');
    setPassword('');
  };

  const handleDeleteQuote = (id: string) => {
    if (window.confirm('정말 이 상담 신청 내역을 삭제하시겠습니까?')) {
        const nextQuotes = safeQuotes.filter(q => q.id !== id);
        localStorage.setItem(QUOTES_KEY, JSON.stringify(nextQuotes));
        setLocalQuotes(nextQuotes);
        setQuotes(nextQuotes);
        showToast("삭제되었습니다.", 'success');
    }
  };

  const handleDeleteAllQuotes = () => {
    if (!localQuotes || localQuotes.length === 0) return;
    
    if (window.confirm(`⚠️ 경고: 현재 보관된 ${localQuotes.length}건의 모든 상담 내역을 삭제하시겠습니까?`)) {
        localStorage.setItem(QUOTES_KEY, JSON.stringify([]));
        setLocalQuotes([]);
        setQuotes([]);
        showToast("모든 상담 내역이 삭제되었습니다.", 'success');
    }
  };

  const onManualRefresh = () => {
    const data = refreshLocalQuotes();
    if(data.length > 0) showToast("새로고침 완료", 'success');
    else showToast("저장된 데이터가 없습니다.", 'info');
  };

  const handleChangePassword = () => {
    if (pwdForm.current !== storedPassword) { alert('현재 비밀번호가 일치하지 않습니다.'); return; }
    if (pwdForm.new.length < 4) { alert('새 비밀번호는 최소 4자 이상이어야 합니다.'); return; }
    if (pwdForm.new !== pwdForm.confirm) { alert('새 비밀번호가 서로 일치하지 않습니다.'); return; }
    setStoredPassword(pwdForm.new); localStorage.setItem('sincha_admin_pwd', pwdForm.new);
    setPwdForm({ current: '', new: '', confirm: '' }); alert('비밀번호가 변경되었습니다.');
  };
  const handleConfigChange = (key: keyof SiteConfig, value: string) => { setLocalConfig(prev => ({ ...prev, [key]: value })); setHasUnsavedChanges(true); };
  const saveConfig = () => { try { setConfig(localConfig); setHasUnsavedChanges(false); alert('저장되었습니다.'); } catch (error) { alert('저장 실패'); } };
  
  const compressImage = (file: File): Promise<string> => { 
    return new Promise((resolve, reject) => { 
      const reader = new FileReader(); 
      reader.readAsDataURL(file); 
      reader.onload = (e) => { 
        const img = new Image(); 
        img.src = e.target?.result as string; 
        img.onload = () => { 
          const canvas = document.createElement('canvas'); 
          const MAX_WIDTH = 800; 
          let width = img.width; 
          let height = img.height; 
          if (width > MAX_WIDTH) { 
            height *= MAX_WIDTH / width; 
            width = MAX_WIDTH; 
          } 
          canvas.width = width; 
          canvas.height = height; 
          const ctx = canvas.getContext('2d'); 
          if (ctx) { 
            ctx.clearRect(0, 0, width, height); 
            ctx.drawImage(img, 0, 0, width, height); 
          } 
          // [수정됨] PNG 감지 로직 강화 (확장자 및 MIME 타입 체크)
          // 투명 배경 유지를 위해 PNG는 반드시 image/png로 처리
          const isPng = file.type === 'image/png' || file.name.toLowerCase().endsWith('.png');
          const outputFormat = isPng ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(outputFormat, 0.8)); 
        }; 
        img.onerror = reject; 
      }; 
      reader.onerror = reject; 
    }); 
  };
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => { const file = e.target.files?.[0]; if (file) { try { const compressed = await compressImage(file); callback(compressed); e.target.value = ''; } catch (err) { alert("오류 발생"); } } };
  const addCar = () => { if (newCar.name && newCar.image) { let brand = newCar.brand || ''; if (!brand) { if (carCategory === 'hyundai') brand = '현대자동차'; else if (carCategory === 'kia') brand = '기아자동차'; else if (carCategory === 'renault_chevrolet') brand = '르노코리아'; else if (carCategory === 'low_credit') brand = '특판차량'; else if (carCategory === 'one_year') brand = '12개월'; } const car: Car = { id: Date.now().toString(), name: newCar.name, brand: brand, monthlyRentalPrice: newCar.monthlyRentalPrice || 0, monthlyLeasePrice: newCar.monthlyLeasePrice || 0, image: newCar.image, tags: ['New'], specs: { fuel: '정보없음', type: '정보없음' } }; if (['hyundai', 'kia', 'renault_chevrolet'].includes(carCategory)) { setCars(prev => [car, ...prev]); } else if (carCategory === 'imported') { setImportedCars(prev => [car, ...prev]); } else if (carCategory === 'low_credit') { setLowCreditCars(prev => [car, ...prev]); } else if (carCategory === 'one_year') { setOneYearCars(prev => [car, ...prev]); } else { setEvCars(prev => [car, ...prev]); } setNewCar({ name: '', brand: '', monthlyRentalPrice: 0, monthlyLeasePrice: 0, image: '', tags: [] }); alert('추가되었습니다.'); } };
  const removeCar = (id: string, category: CarCategory) => { if(window.confirm('삭제하시겠습니까?')) { if (['hyundai', 'kia', 'renault_chevrolet'].includes(category)) { setCars(prev => prev.filter(c => c.id !== id)); } else if (category === 'imported') { setImportedCars(prev => prev.filter(c => c.id !== id)); } else if (category === 'low_credit') { setLowCreditCars(prev => prev.filter(c => c.id !== id)); } else if (category === 'one_year') { setOneYearCars(prev => prev.filter(c => c.id !== id)); } else { setEvCars(prev => prev.filter(c => c.id !== id)); } } };
  
  // 이미지 수정 핸들러
  const startEditImage = (car: Car) => { setEditingCarId(car.id); setTempEditImage(car.image); setTimeout(() => editFileInputRef.current?.click(), 0); };
  const saveImageEdit = (id: string, category: CarCategory) => { if (['hyundai', 'kia', 'renault_chevrolet'].includes(category)) { setCars(prev => prev.map(c => c.id === id ? { ...c, image: tempEditImage } : c)); } else if (category === 'imported') { setImportedCars(prev => prev.map(c => c.id === id ? { ...c, image: tempEditImage } : c)); } else if (category === 'low_credit') { setLowCreditCars(prev => prev.map(c => c.id === id ? { ...c, image: tempEditImage } : c)); } else if (category === 'one_year') { setOneYearCars(prev => prev.map(c => c.id === id ? { ...c, image: tempEditImage } : c)); } else { setEvCars(prev => prev.map(c => c.id === id ? { ...c, image: tempEditImage } : c)); } setEditingCarId(null); };

  // [New] 텍스트 정보 수정 핸들러
  const startTextEdit = (car: Car) => {
    setTextEditingId(car.id);
    setEditFormData({
        name: car.name,
        rental: car.monthlyRentalPrice,
        lease: car.monthlyLeasePrice
    });
  };

  const cancelTextEdit = () => {
    setTextEditingId(null);
  };

  const saveTextEdit = (id: string, category: CarCategory) => {
    const updater = (prev: Car[]) => prev.map(c => c.id === id ? {
        ...c,
        name: editFormData.name,
        monthlyRentalPrice: editFormData.rental,
        monthlyLeasePrice: editFormData.lease
    } : c);

    if (['hyundai', 'kia', 'renault_chevrolet'].includes(category)) setCars(updater);
    else if (category === 'imported') setImportedCars(updater);
    else if (category === 'low_credit') setLowCreditCars(updater);
    else if (category === 'one_year') setOneYearCars(updater);
    else setEvCars(updater); // ev

    setTextEditingId(null);
    showToast('차량 정보가 수정되었습니다.', 'success');
  };

  const getCategoryTitle = (cat: CarCategory) => {
    switch(cat) {
      case 'hyundai': return '현대자동차';
      case 'kia': return '기아자동차';
      case 'renault_chevrolet': return '르노/KGM/쉐보레';
      case 'imported': return '수입차';
      case 'ev': return '전기차(EV)';
      case 'low_credit': return '저신용 특판';
      case 'one_year': return '1년 렌트';
      default: return '';
    }
  };

  const getCurrentCars = () => {
    if (carCategory === 'hyundai') return cars.filter(c => c.brand === '현대자동차');
    if (carCategory === 'kia') return cars.filter(c => c.brand === '기아자동차');
    if (carCategory === 'renault_chevrolet') return cars.filter(c => c.brand === '르노코리아' || c.brand === '쉐보레' || c.brand === 'KGM' || c.brand === 'KG모빌리티' || c.brand === '쌍용자동차');
    if (carCategory === 'imported') return importedCars;
    if (carCategory === 'ev') return evCars;
    if (carCategory === 'low_credit') return lowCreditCars;
    if (carCategory === 'one_year') return oneYearCars;
    return [];
  };

  const currentCars = getCurrentCars();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-10 rounded-[32px] shadow-xl w-full max-w-md border border-gray-100">
          <div className="text-center mb-8">
            <Logo src={config.logoUrl} className="h-10 w-auto mx-auto object-contain" />
            <h2 className="text-2xl font-black mt-4 text-gray-900">관리자 로그인</h2>
            <p className="text-gray-400 text-sm mt-2">시스템 접근을 위해 로그인이 필요합니다.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">아이디</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-6 py-4 bg-gray-50 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-[#FF6B00]" placeholder="Admin ID" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-500 mb-2">비밀번호</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-6 py-4 bg-gray-50 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-[#FF6B00]" placeholder="Password" />
            </div>
            {loginError && <div className="text-red-500 text-sm font-bold text-center bg-red-50 py-2 rounded-lg">⚠️ {loginError}</div>}
            <button type="submit" className="w-full bg-[#FF6B00] text-white py-4 rounded-2xl font-black text-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30">로그인</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 relative">
      {toastMessage.show && (
        <div className={`fixed bottom-10 right-10 z-50 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeInUp ${toastMessage.type === 'success' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 border border-gray-100'}`}>
            <span className="text-xl">{toastMessage.type === 'success' ? '🔔' : 'ℹ️'}</span>
            <div className="font-bold pr-2">{toastMessage.text}</div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="w-full md:w-64 space-y-2">
            <div className="mb-8 px-4">
              <Logo src={config.logoUrl} className="h-10 w-auto object-contain" />
              <div className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-widest">Admin Dashboard</div>
            </div>
            {[
              { id: 'quotes', label: '상담 신청 현황', icon: '📝' },
              { id: 'cars', label: '차량 라인업 관리', icon: '🚗' },
              { id: 'settings', label: '사이트 환경 설정', icon: '⚙️' },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`w-full text-left px-6 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all ${activeTab === tab.id ? 'bg-[#FF6B00] text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100'}`}>
                <span>{tab.icon}</span>{tab.label}
              </button>
            ))}

            <div className="mt-4 space-y-2">
                <button onClick={testNotification} className="w-full text-left px-6 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all border-2 bg-white border-gray-100 text-gray-400 hover:border-gray-300">
                    <span>🔊</span>알림 테스트
                </button>
            </div>
            
            <button onClick={handleLogout} className="w-full text-left px-6 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all bg-gray-200 text-gray-600 hover:bg-gray-300 mt-4">
              <span>🚪</span>로그아웃
            </button>
          </div>

          <div className="flex-1">
            {activeTab === 'quotes' && (
              <div className="bg-white rounded-[32px] shadow-sm p-8 border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <h3 className="text-2xl font-black">실시간 상담 신청 내역</h3>
                        <button onClick={onManualRefresh} className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors flex items-center gap-1">
                            <span>↻</span><span>새로고침</span>
                        </button>
                    </div>
                    {safeQuotes.length > 0 && (
                        <button onClick={handleDeleteAllQuotes} className="bg-red-50 text-red-500 px-4 py-2 rounded-xl text-sm font-bold hover:bg-red-500 hover:text-white transition-colors flex items-center gap-2">
                          <span>🗑️</span><span>전체 삭제</span>
                        </button>
                    )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-gray-400 text-sm border-b">
                        <th className="pb-4 text-left font-bold">신청일시</th>
                        <th className="pb-4 text-left font-bold">이름</th>
                        <th className="pb-4 text-left font-bold">연락처</th>
                        <th className="pb-4 text-left font-bold">희망차량</th>
                        <th className="pb-4 text-left font-bold">구분</th>
                        <th className="pb-4 text-left font-bold">상태</th>
                        <th className="pb-4 text-left font-bold">관리</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {(safeQuotes.length === 0) ? (
                        <tr><td colSpan={7} className="py-20 text-center text-gray-400 font-medium">접수된 내역이 없습니다.</td></tr>
                      ) : (
                        safeQuotes.map(q => (
                          <tr key={q.id} className="text-sm hover:bg-orange-50/30 transition-colors group">
                            <td className="py-4 font-medium">{new Date(q.createdAt).toLocaleString()}</td>
                            <td className="py-4 font-black text-gray-900">{q.customerName}</td>
                            <td className="py-4">{q.phone}</td>
                            <td className="py-4 text-[#FF6B00] font-bold">{q.carName}</td>
                            <td className="py-4 uppercase">{q.serviceType}</td>
                            <td className="py-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Active</span></td>
                            <td className="py-4">
                                <button onClick={(e) => { e.stopPropagation(); handleDeleteQuote(q.id); }} className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors" title="삭제">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {/* ... other tabs (Cars, Settings) - reusing existing logic ... */}
            {activeTab === 'cars' && (
              <div className="space-y-8">
                 <div className="flex flex-wrap gap-3">
                  {(['hyundai', 'kia', 'renault_chevrolet', 'ev', 'imported', 'low_credit', 'one_year'] as CarCategory[]).map(cat => (
                    <button key={cat} onClick={() => setCarCategory(cat)} className={`flex-1 min-w-[120px] py-4 rounded-2xl font-black text-sm transition-all ${carCategory === cat ? 'bg-[#FF6B00] text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                      {getCategoryTitle(cat)}
                    </button>
                  ))}
                </div>
                <div className="bg-white rounded-[32px] shadow-sm p-8 border border-gray-100">
                    <h3 className="text-2xl font-black mb-6">{getCategoryTitle(carCategory)} 등록</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="차량명" value={newCar.name} onChange={e => setNewCar({...newCar, name: e.target.value})} className="col-span-2 px-4 py-3 bg-gray-50 rounded-xl" />
                        <input type="number" placeholder="월 렌탈료" value={newCar.monthlyRentalPrice || ''} onChange={e => setNewCar({...newCar, monthlyRentalPrice: Number(e.target.value)})} className="px-4 py-3 bg-gray-50 rounded-xl" />
                        <input type="number" placeholder="월 리스료" value={newCar.monthlyLeasePrice || ''} onChange={e => setNewCar({...newCar, monthlyLeasePrice: Number(e.target.value)})} className="px-4 py-3 bg-gray-50 rounded-xl" />
                        <div className="col-span-2">
                             <input type="file" ref={fileInputRef} className="hidden" onChange={e => handleFileChange(e, (b64) => setNewCar({...newCar, image: b64}))} />
                             <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 bg-gray-100 rounded-xl text-gray-500 font-bold hover:bg-gray-200">{newCar.image ? "이미지 선택됨" : "이미지 업로드"}</button>
                        </div>
                        <button onClick={addCar} className="col-span-2 py-4 bg-gray-900 text-white rounded-xl font-black hover:bg-black">추가하기</button>
                    </div>
                </div>
                <div className="bg-white rounded-[32px] shadow-sm p-8 border border-gray-100">
                    <input type="file" ref={editFileInputRef} className="hidden" onChange={e => handleFileChange(e, (b64) => setTempEditImage(b64))} />
                     <div className="grid gap-4">
                        {currentCars.map(car => (
                            <div key={car.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                <div className="flex items-center gap-4 flex-1">
                                    <img src={editingCarId === car.id ? tempEditImage : car.image} className="w-16 h-12 object-cover rounded-lg" alt="" />
                                    {textEditingId === car.id ? (
                                        <div className="flex-1 grid grid-cols-1 gap-2">
                                            <input 
                                                type="text" 
                                                value={editFormData.name} 
                                                onChange={e => setEditFormData({...editFormData, name: e.target.value})}
                                                className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-sm font-bold w-full"
                                                placeholder="차량명"
                                            />
                                            <div className="flex gap-2">
                                                <input 
                                                    type="number" 
                                                    value={editFormData.rental} 
                                                    onChange={e => setEditFormData({...editFormData, rental: Number(e.target.value)})}
                                                    className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-sm w-32"
                                                    placeholder="렌탈료"
                                                />
                                                <input 
                                                    type="number" 
                                                    value={editFormData.lease} 
                                                    onChange={e => setEditFormData({...editFormData, lease: Number(e.target.value)})}
                                                    className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-sm w-32"
                                                    placeholder="리스료"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <div className="font-bold">{car.name}</div>
                                            <div className="text-xs text-[#FF6B00]">렌트: {car.monthlyRentalPrice.toLocaleString()}원</div>
                                            <div className="text-xs text-gray-500">리스: {car.monthlyLeasePrice.toLocaleString()}원</div>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    {/* 이미지 수정 모드일 때 */}
                                    {editingCarId === car.id ? (
                                        <>
                                            <button onClick={() => saveImageEdit(car.id, carCategory)} className="text-green-500 font-bold text-sm">이미지저장</button>
                                            <button onClick={() => setEditingCarId(null)} className="text-gray-400 font-bold text-sm">취소</button>
                                        </>
                                    ) : textEditingId === car.id ? (
                                        /* 텍스트 수정 모드일 때 */
                                        <>
                                            <button onClick={() => saveTextEdit(car.id, carCategory)} className="text-green-500 font-bold text-sm">저장</button>
                                            <button onClick={() => cancelTextEdit()} className="text-gray-400 font-bold text-sm">취소</button>
                                        </>
                                    ) : (
                                        /* 기본 모드 */
                                        <>
                                            <button onClick={() => startEditImage(car)} className="text-blue-500 font-bold text-sm">사진변경</button>
                                            <button onClick={() => startTextEdit(car)} className="text-gray-600 font-bold text-sm bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">정보수정</button>
                                            <button onClick={() => removeCar(car.id, carCategory)} className="text-red-500 font-bold text-sm">삭제</button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
              </div>
            )}
            
            {activeTab === 'settings' && (
              <div className="max-w-2xl">
                 <div className="bg-white rounded-[32px] shadow-sm p-8 border border-gray-100 mb-8">
                     <h3 className="text-2xl font-black mb-6">설정</h3>
                     <div className="space-y-4">
                        <input type="file" ref={logoFileInputRef} className="hidden" onChange={e => handleFileChange(e, b64 => {setLocalConfig(p => ({...p, logoUrl: b64})); setHasUnsavedChanges(true);})} />
                        <button onClick={() => logoFileInputRef.current?.click()} className="w-full py-3 border border-gray-200 rounded-xl font-bold hover:bg-gray-50">로고 변경</button>
                        <input type="text" value={localConfig.contactPhone} onChange={e => handleConfigChange('contactPhone', e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl font-bold" />
                        <button onClick={saveConfig} disabled={!hasUnsavedChanges} className={`w-full py-4 rounded-xl font-black text-white ${hasUnsavedChanges ? 'bg-[#FF6B00]' : 'bg-gray-300'}`}>저장</button>
                     </div>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
