
import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import renderMathInElement from 'katex/dist/contrib/auto-render';
import 'katex/dist/katex.min.css';

interface LatexPreviewProps {
  code: string;
}

export const LatexPreview: React.FC<LatexPreviewProps> = ({ code }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        const content = code.trim();
        containerRef.current.innerHTML = content;

        if (renderMathInElement) {
          renderMathInElement(containerRef.current, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false },
              { left: '\\(', right: '\\)', display: false },
              { left: '\\[', right: '\\]', display: true },
              { left: '\\begin{equation}', right: '\\end{equation}', display: true },
              { left: '\\begin{align}', right: '\\end{align}', display: true },
              { left: "\\begin{center}", right: "\\end{center}", display: true }
            ],
            throwOnError: false,
            trust: true,
            strict: false
          });
        }
      } catch (e) {
        console.warn("Preview render error:", e);
      }
    }
  }, [code]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Visual Preview</span>
      </div>
      <div className="flex-1 p-8 overflow-auto flex items-center justify-center min-h-[300px]">
        <div ref={containerRef} className="max-w-full overflow-x-auto text-lg" />
      </div>
      <div className="p-3 bg-indigo-50 border-t border-indigo-100 text-[10px] text-indigo-600 italic">
        * Preview is optimized for math snippets. Large documents may show raw code.
      </div>
    </div>
  );
};
