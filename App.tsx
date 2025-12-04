import React, { useState } from 'react';
import { PosterMode } from './types';
import { POSTER_STYLES } from './constants';
import StyleCard from './components/StyleCard';
import { generatePoster, editPoster, fileToBase64 } from './services/geminiService';

const App: React.FC = () => {
  // App State
  const [mode, setMode] = useState<PosterMode>(PosterMode.GENERATE);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Form State - Generation
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedStyleId, setSelectedStyleId] = useState<string>(POSTER_STYLES[0].id);
  const [customStylePrompt, setCustomStylePrompt] = useState('');

  // Form State - Edit
  const [editImageFile, setEditImageFile] = useState<File | null>(null);
  const [editPrompt, setEditPrompt] = useState('');

  const handleGenerate = async () => {
    if (!productName || !description) {
      setError("Nama produk dan deskripsi wajib diisi.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const style = POSTER_STYLES.find(s => s.id === selectedStyleId);
      const baseStylePrompt = style ? style.promptModifier : '';
      const finalStylePrompt = `${baseStylePrompt} ${customStylePrompt}`.trim();

      const imageUrl = await generatePoster(
        productName,
        description,
        finalStylePrompt
      );
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      setError(err.message || "Gagal menggenerate gambar. Pastikan API Key valid.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!editImageFile || !editPrompt) {
      setError("Mohon upload gambar dan berikan instruksi edit.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64 = await fileToBase64(editImageFile);
      const imageUrl = await editPoster(base64, editImageFile.type, editPrompt);
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      setError(err.message || "Gagal mengedit gambar.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setEditImageFile(e.target.files[0]);
    }
  };

  const inputClasses = "w-full px-4 py-3 bg-gray-100 border-2 border-transparent rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-0 text-gray-900 placeholder-gray-500 font-medium transition-all outline-none";
  const textareaClasses = "w-full px-4 py-3 bg-gray-100 border-2 border-transparent rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-0 text-gray-900 placeholder-gray-500 font-medium transition-all outline-none resize-none";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center text-yellow-900 font-bold text-xl">🍌</div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">UMKM Poster AI</h1>
              <p className="text-xs text-slate-500 -mt-1">Powered by Nano Banana (Flash Image)</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-500 hidden sm:block">
               API Key: Auto (Env)
             </span>
             <div className="text-xs text-gray-400 hidden sm:block">
               Bikin poster jualan sekelas profesional dalam detik
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 gap-6 grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT PANEL: Controls */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Mode Switcher */}
          <div className="bg-white p-1.5 rounded-xl shadow-sm border border-gray-100 flex">
            <button
              onClick={() => setMode(PosterMode.GENERATE)}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                mode === PosterMode.GENERATE 
                  ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              🎨 Buat Baru (Generate)
            </button>
            <button
              onClick={() => setMode(PosterMode.EDIT)}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                mode === PosterMode.EDIT 
                  ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              ✨ Edit Poster (Edit)
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col gap-5">
            {mode === PosterMode.GENERATE ? (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nama Produk</label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Contoh: Kopi Susu Gula Aren"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Deskripsi Produk</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Jelaskan produkmu. Contoh: Minuman kopi dingin menyegarkan dengan susu creamy dan gula aren asli."
                    rows={3}
                    className={textareaClasses}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Pilih Gaya Visual</label>
                  <div className="grid grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
                    {POSTER_STYLES.map((style) => (
                      <StyleCard
                        key={style.id}
                        styleData={style}
                        isSelected={selectedStyleId === style.id}
                        onSelect={setSelectedStyleId}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Tambahan Gaya (Opsional)</label>
                  <input
                    type="text"
                    value={customStylePrompt}
                    onChange={(e) => setCustomStylePrompt(e.target.value)}
                    placeholder="Contoh: Latar belakang warna pastel, pencahayaan sunset..."
                    className={inputClasses}
                  />
                  <p className="text-xs text-gray-400 mt-1">Tambahkan detail spesifik seperti warna atau suasana.</p>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sedang Membuat...
                    </>
                  ) : (
                    <>🚀 Generate Poster</>
                  )}
                </button>
              </>
            ) : (
              /* EDIT MODE UI */
              <>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-800 text-sm">
                  <strong className="block mb-1">Mode Edit (Nano Banana) 🍌</strong>
                  Upload poster atau foto produk, lalu beri instruksi untuk mengubahnya.
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Upload Gambar</label>
                  <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors bg-gray-50">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {editImageFile ? (
                      <div className="text-emerald-600 font-medium truncate px-4">
                        ✅ {editImageFile.name}
                      </div>
                    ) : (
                      <div className="text-gray-400">
                        <div className="text-3xl mb-2">📁</div>
                        <span className="text-sm">Klik untuk upload gambar</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Instruksi Edit</label>
                  <textarea
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    placeholder="Contoh: Tambahkan efek retro, Hilangkan background, Buat lebih cerah..."
                    rows={3}
                    className={textareaClasses}
                  />
                </div>

                <button
                  onClick={handleEdit}
                  disabled={isLoading || !editImageFile}
                  className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Sedang Mengedit...' : '✨ Edit dengan AI'}
                </button>
              </>
            )}

            {error && (
              <div className="mt-2 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Result */}
        <div className="lg:col-span-7 flex flex-col h-full">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex-1 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden">
            
            {generatedImage ? (
              <div className="relative w-full h-full flex flex-col items-center">
                <div className="flex-1 flex items-center justify-center w-full bg-slate-100 rounded-xl overflow-hidden mb-4 border border-slate-200">
                  <img 
                    src={generatedImage} 
                    alt="Generated Poster" 
                    className="max-h-[600px] w-auto object-contain shadow-2xl"
                  />
                </div>
                <div className="flex gap-4 w-full max-w-md">
                   <a 
                    href={generatedImage} 
                    download={`poster-${mode.toLowerCase()}-${Date.now()}.png`}
                    className="flex-1 bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-xl text-center font-medium transition-colors"
                   >
                     ⬇️ Simpan Gambar
                   </a>
                   <button 
                    onClick={() => setGeneratedImage(null)}
                    className="px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl font-medium transition-colors"
                   >
                     Tutup
                   </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400">
                {isLoading ? (
                   <div className="flex flex-col items-center animate-pulse">
                     <div className="w-24 h-32 bg-gray-200 rounded-lg mb-4"></div>
                     <p className="text-sm font-medium text-gray-500">
                       {mode === PosterMode.GENERATE ? 'Nano Banana sedang melukis...' : 'Nano Banana sedang mengedit...'}
                     </p>
                   </div>
                ) : (
                  <>
                    <div className="text-6xl mb-4 opacity-20">🖼️</div>
                    <h3 className="text-lg font-medium text-gray-500 mb-1">Preview Poster</h3>
                    <p className="text-sm text-gray-400">
                      Poster yang dibuat akan muncul di sini. <br/>
                      Klik gambar untuk memperbesar.
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;