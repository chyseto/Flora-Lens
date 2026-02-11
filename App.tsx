
import React, { useState, useRef } from 'react';
import { Layout } from './components/Layout';
import { analyzeAnimalImage } from './services/geminiService';
import { AnalysisState, AnimalInfo } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    loading: false,
    error: null,
    result: null,
    imagePreview: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setState(prev => ({
        ...prev,
        imagePreview: base64,
        error: null,
        result: null
      }));
      performAnalysis(base64);
    };
    reader.readAsDataURL(file);
  };

  const performAnalysis = async (image: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const result = await analyzeAnimalImage(image);
      setState(prev => ({ ...prev, loading: false, result }));
    } catch (err: any) {
      setState(prev => ({ ...prev, loading: false, error: err.message }));
    }
  };

  const resetSearch = () => {
    setState({
      loading: false,
      error: null,
      result: null,
      imagePreview: null,
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <Layout>
      <section className="relative overflow-hidden pt-16 pb-20 px-4">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-indigo-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Jelajahi Kerajaan <span className="gradient-text">Satwa</span> Digital
          </h2>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Identifikasi hewan apa pun dalam sekejap. Dapatkan informasi detail mengenai spesies, habitat, dan fakta uniknya.
          </p>

          {!state.imagePreview ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group cursor-pointer max-w-xl mx-auto bg-white border-2 border-dashed border-orange-200 hover:border-orange-500 rounded-[2.5rem] p-12 transition-all duration-300 shadow-sm hover:shadow-2xl"
            >
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Unggah Foto Hewan</h3>
                <p className="text-slate-500">Ketuk untuk mengambil gambar dari galeri atau kamera</p>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="relative group rounded-[3rem] overflow-hidden shadow-2xl bg-white aspect-video md:aspect-auto border-4 border-white">
                <img 
                  src={state.imagePreview} 
                  alt="Preview" 
                  className="w-full h-auto max-h-[600px] object-cover"
                />
                {state.loading && (
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-center text-white p-6">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-6 font-bold text-xl tracking-wide">Menganalisis Spesies...</p>
                    <p className="text-sm text-slate-300 mt-2 italic">Mencocokkan pola dengan database satwa liar...</p>
                  </div>
                )}
                {state.error && (
                   <div className="absolute inset-0 bg-red-900/50 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6">
                    <div className="bg-white/20 p-4 rounded-full mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="font-bold text-xl mb-2 text-center">{state.error}</p>
                    <button 
                      onClick={resetSearch}
                      className="mt-6 px-8 py-3 bg-white text-red-600 rounded-full font-bold hover:bg-slate-100 shadow-lg transition-all"
                    >
                      Coba Lagi
                    </button>
                  </div>
                )}
              </div>

              {!state.loading && state.result && (
                <div className="text-left space-y-8 animate-in zoom-in-95 duration-500">
                  {!state.result.isAnimal ? (
                    <div className="bg-slate-900 text-white p-8 rounded-[2rem] flex items-center space-x-6 border-l-8 border-orange-500 shadow-xl">
                      <div className="text-orange-500 bg-orange-500/10 p-4 rounded-2xl">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold mb-2">Bukan Seekor Hewan</h4>
                        <p className="text-slate-400">Maaf, sistem kami tidak mendeteksi makhluk hidup dalam foto ini. Silakan unggah foto hewan yang lebih jelas.</p>
                        <button onClick={resetSearch} className="mt-4 text-orange-400 font-bold hover:text-orange-300 transition-colors underline">Ambil Foto Lain</button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {/* Hero Info Card */}
                      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-orange-50 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full -mr-8 -mt-8"></div>
                        
                        <div className="flex flex-col md:flex-row md:items-start justify-between mb-10 gap-6">
                          <div>
                            <div className="flex items-center space-x-3 mb-3">
                              <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-bold rounded-full tracking-wide">
                                {state.result.type}
                              </span>
                              <span className="px-4 py-1.5 bg-orange-100 text-orange-700 text-sm font-bold rounded-full tracking-wide">
                                {state.result.conservationStatus}
                              </span>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-2">{state.result.name}</h3>
                            <p className="text-orange-600 text-xl italic font-serif opacity-80">{state.result.scientificName}</p>
                          </div>
                          <button 
                            onClick={resetSearch}
                            className="bg-slate-50 hover:bg-orange-50 p-4 rounded-2xl text-slate-400 hover:text-orange-600 transition-all group shadow-sm"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-6">
                            <h4 className="flex items-center text-xl font-bold text-slate-800">
                              <span className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mr-3 text-orange-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2.5 2.5 0 012.5-2.5h1.065M15 20.25a9 9 0 110-18.5 9 9 0 010 18.5z" />
                                </svg>
                              </span>
                              Habitat Alami
                            </h4>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                              <p className="text-slate-600 leading-relaxed text-lg">
                                {state.result.habitat}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-6">
                            <h4 className="flex items-center text-xl font-bold text-slate-800">
                              <span className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mr-3 text-indigo-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </span>
                              Fakta Menarik
                            </h4>
                            <ul className="space-y-4">
                              {state.result.facts.map((fact, i) => (
                                <li key={i} className="flex items-start bg-white p-4 rounded-2xl shadow-sm border border-slate-50 hover:border-orange-200 transition-colors">
                                  <span className="text-orange-500 font-black mr-3 text-xl">#</span>
                                  <span className="text-slate-600 leading-relaxed">{fact}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                      
                      {/* Metric Widgets */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-indigo-900 text-white p-8 rounded-[2.5rem] flex flex-col items-center text-center shadow-2xl">
                          <div className="bg-white/10 p-3 rounded-2xl mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                          </div>
                          <span className="text-xs uppercase font-bold tracking-[0.2em] opacity-60 mb-2">Tingkat Aktivitas</span>
                          <span className="text-xl font-black">Diurnal</span>
                        </div>
                        <div className="bg-orange-600 text-white p-8 rounded-[2.5rem] flex flex-col items-center text-center shadow-2xl shadow-orange-200">
                          <div className="bg-white/20 p-3 rounded-2xl mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </div>
                          <span className="text-xs uppercase font-bold tracking-[0.2em] opacity-70 mb-2">Sosialisasi</span>
                          <span className="text-xl font-black">Berkelompok</span>
                        </div>
                        <div className="bg-white text-slate-800 p-8 rounded-[2.5rem] flex flex-col items-center text-center shadow-xl border border-slate-100">
                          <div className="bg-slate-100 p-3 rounded-2xl mb-4 text-slate-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                          </div>
                          <span className="text-xs uppercase font-bold tracking-[0.2em] text-slate-400 mb-2">Populasi</span>
                          <span className="text-xl font-black">Stabil</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            className="hidden" 
            accept="image/*"
          />
        </div>
      </section>

      {/* Feature Section */}
      {!state.imagePreview && (
        <section className="bg-white py-24 px-4 border-t border-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center p-8 space-y-4 hover:bg-slate-50 rounded-[2rem] transition-colors">
                <div className="w-16 h-16 bg-orange-100 rounded-3xl flex items-center justify-center mx-auto text-orange-600 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-black text-slate-900">Akurasi AI Tinggi</h4>
                <p className="text-slate-500 leading-relaxed">
                  Algoritma kami dilatih dengan jutaan gambar satwa untuk presisi identifikasi yang luar biasa.
                </p>
              </div>
              <div className="text-center p-8 space-y-4 hover:bg-slate-50 rounded-[2rem] transition-colors">
                <div className="w-16 h-16 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto text-indigo-600 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h4 className="text-2xl font-black text-slate-900">Ensiklopedia Komplit</h4>
                <p className="text-slate-500 leading-relaxed">
                  Dari habitat tersembunyi hingga diet harian, pelajari segala hal tentang fauna yang Anda temui.
                </p>
              </div>
              <div className="text-center p-8 space-y-4 hover:bg-slate-50 rounded-[2rem] transition-colors">
                <div className="w-16 h-16 bg-blue-100 rounded-3xl flex items-center justify-center mx-auto text-blue-600 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-black text-slate-900">Misi Konservasi</h4>
                <p className="text-slate-500 leading-relaxed">
                  Kami berkomitmen membantu upaya perlindungan satwa melalui edukasi publik yang interaktif.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default App;
