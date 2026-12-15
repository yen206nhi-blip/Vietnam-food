import React from 'react';

interface HeaderProps {
  savedCount: number;
  onOpenNotebook: () => void;
}

export const Header: React.FC<HeaderProps> = ({ savedCount, onOpenNotebook }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-sm border-b border-stone-300/70">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
        >
          越南風味誌
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="主導覽列"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#dishes"
            className="hover:text-stone-900 hover:underline underline-offset-8 decoration-stone-400 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            經典名菜
          </a>
          <a
            href="#regions"
            className="hover:text-stone-900 hover:underline underline-offset-8 decoration-stone-400 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            南北風味
          </a>
          <a
            href="#aromatics"
            className="hover:text-stone-900 hover:underline underline-offset-8 decoration-stone-400 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            靈魂香料
          </a>
          <a
            href="#philosophy"
            className="hover:text-stone-900 hover:underline underline-offset-8 decoration-stone-400 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            飲食哲學
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenNotebook}
            className="px-4 py-2 min-h-[40px] text-xs font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EE]"
          >
            {savedCount > 0 ? `風味清單 (${savedCount})` : '風味清單'}
          </button>
        </div>
      </div>
    </header>
  );
};
