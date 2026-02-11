
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-50 glass-card bg-white/70 border-b border-orange-100 px-4 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-orange-600 p-2 rounded-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h1 className="text-xl md:text-2xl font-bold gradient-text">FaunaScan</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Home</a>
            <a href="#" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Encyclopedia</a>
            <a href="#" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Conservation</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">FaunaScan</h3>
            <p className="text-sm leading-relaxed">
              Teknologi AI tercanggih untuk mengenali keanekaragaman fauna di seluruh penjuru dunia.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Eksplorasi</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-400">Peta Habitat</a></li>
              <li><a href="#" className="hover:text-orange-400">Spesies Terancam</a></li>
              <li><a href="#" className="hover:text-orange-400">Komunitas Wildlife</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Teknologi</h4>
            <div className="flex items-center space-x-3 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
              <span className="text-sm">Powered by Gemini 3 Flash</span>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          &copy; {new Date().getFullYear()} FaunaScan AI. Melindungi Alam Melalui Pengetahuan.
        </div>
      </footer>
    </div>
  );
};
