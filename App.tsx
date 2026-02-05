
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LatexPreview } from './components/LatexPreview';
import { FORMAT_OPTIONS } from './constants';
import { latexService } from './services/geminiService';
import {
  Copy,
  RotateCcw,
  Wand2,
  Code2,
  Check,
  AlertCircle,
  FileCode,
  LayoutGrid
} from 'lucide-react';

const App: React.FC = () => {
  const [inputCode, setInputCode] = useState<string>(`Câu 1: Một vật rơi tự do từ độ cao h. Tính vận tốc khi chạm đất.
Câu 2: Tính công của lực F làm vật di chuyển quãng đường s.
Câu 3: Một nhiệt kế Celsius đo được 20-32 độ C là 1.5cm. Tính khoảng cách 14-50 độ C.
Dữ kiện: Delta t1 = 32-20 = 12 độ C ứng với d1 = 1.5cm.
Câu 4: ...
Câu 5: ...`);
  const [outputCode, setOutputCode] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState(FORMAT_OPTIONS[0]);
  const [isFormatting, setIsFormatting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormat = async () => {
    if (!inputCode.trim()) return;
    setIsFormatting(true);
    setError(null);
    try {
      const formatted = await latexService.formatLatex(inputCode, selectedFormat.systemPrompt);
      setOutputCode(formatted);
    } catch (err: any) {
      setError(err.message || 'Failed to format LaTeX. Please check your connection.');
    } finally {
      setIsFormatting(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setInputCode('');
    setOutputCode('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8 space-y-6">
        {/* Controls Section */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-indigo-500" />
                Formatting Configuration
              </h2>
              <p className="text-sm text-slate-500">Select your preferred LaTeX style and rules.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={reset}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-600"
                title="Reset Editor"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button
                onClick={handleFormat}
                disabled={isFormatting || !inputCode.trim()}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all shadow-sm
                  ${isFormatting ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'}
                `}
              >
                {isFormatting ? (
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
                ) : (
                  <Wand2 className="w-5 h-5" />
                )}
                {isFormatting ? 'Formatting...' : 'Format LaTeX'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FORMAT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedFormat(opt)}
                className={`text-left p-4 rounded-xl border-2 transition-all group
                  ${selectedFormat.id === opt.id
                    ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-100'
                    : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}
                `}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`font-semibold ${selectedFormat.id === opt.id ? 'text-indigo-700' : 'text-slate-700'}`}>
                    {opt.label}
                  </span>
                  {selectedFormat.id === opt.id && <Check className="w-4 h-4 text-indigo-600" />}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{opt.description}</p>
              </button>
            ))}
          </div>
        </section>

        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl animate-in fade-in slide-in-from-top-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-420px)] min-h-[600px]">
          {/* Input Panel */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
              <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Source LaTeX</span>
                </div>
                <button
                  onClick={() => handleCopy(inputCode)}
                  className="p-1 hover:bg-slate-200 rounded transition-colors"
                >
                  <Copy className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <textarea
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Paste your messy LaTeX code here..."
                className="flex-1 w-full p-4 mono text-sm focus:outline-none resize-none bg-slate-50/30 leading-relaxed"
                spellCheck={false}
              />
            </div>
          </div>

          {/* Result Panel */}
          <div className="flex flex-col gap-6">
            {/* Formatted Code Output */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden flex flex-col flex-1">
              <div className="px-4 py-2 border-b border-slate-800 bg-slate-800/50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Formatted Output</span>
                </div>
                {outputCode && (
                  <button
                    onClick={() => handleCopy(outputCode)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy Code'}
                  </button>
                )}
              </div>
              <div className="flex-1 relative">
                {!outputCode && !isFormatting && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 p-8 text-center">
                    <Wand2 className="w-12 h-12 mb-4 opacity-10" />
                    <p className="text-sm">Click "Format LaTeX" to see the magic happen.</p>
                  </div>
                )}
                {isFormatting && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/50 z-10">
                    <div className="w-8 h-8 border-3 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4" />
                    <p className="text-indigo-400 text-xs font-medium animate-pulse">Standardizing Syntax...</p>
                  </div>
                )}
                <pre className="p-4 mono text-sm text-indigo-100 overflow-auto h-full leading-relaxed whitespace-pre-wrap">
                  {outputCode}
                </pre>
              </div>
            </div>

            {/* Rendering Preview */}
            <div className="h-1/3 min-h-[250px]">
              <LatexPreview code={outputCode || inputCode} />
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-xs">
            LaTeX Prettify &copy; {new Date().getFullYear()} • Built with Gemini 3 Pro • For Academic Excellence
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
