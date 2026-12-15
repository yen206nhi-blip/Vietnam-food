import React, { useState, useEffect } from 'react';
import { X, Trash2, Copy, Check, ArrowRight } from 'lucide-react';
import { DishItem } from '../data/vietnameseCuisine';
import { DishMedia } from './DishMedia';

interface TastingNotebookDrawerProps {
  isOpen: boolean;
  savedDishes: DishItem[];
  onClose: () => void;
  onRemoveDish: (id: string) => void;
  onClearAll: () => void;
  onSelectDish: (dish: DishItem) => void;
}

export const TastingNotebookDrawer: React.FC<TastingNotebookDrawerProps> = ({
  isOpen,
  savedDishes,
  onClose,
  onRemoveDish,
  onClearAll,
  onSelectDish,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyList = async () => {
    if (savedDishes.length === 0) return;
    const formatted = savedDishes
      .map(
        (d, i) =>
          `${i + 1}. ${d.nameZh}（${d.nameVi}）— ${d.regionLabel}\n   品嚐要點：${d.tastingRitual[0]}`
      )
      .join('\n\n');
    const text = `【我的越南風味清單｜越南風味誌】\n\n${formatted}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FBF9F5] h-full border-l border-stone-300 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-stone-200 bg-[#F7F4EE] flex items-center justify-between">
          <div>
            <h2 id="notebook-drawer-title" className="font-serif text-xl font-semibold text-stone-900">
              我的越南風味清單
            </h2>
            <p className="text-xs text-stone-500 mt-0.5 tabular-nums">
              已收錄 {savedDishes.length} 道必嚐料理
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉風味清單"
            className="w-10 h-10 flex items-center justify-center rounded-md text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedDishes.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-serif text-lg text-stone-800">清單目前尚無收藏料理</p>
              <p className="text-sm text-stone-500 leading-relaxed max-w-xs mx-auto">
                瀏覽下方北、中、南越經典名菜，點擊「加入風味清單」即可建立您的專屬美食探訪筆記。
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-stone-200">
              {savedDishes.map((dish) => (
                <li key={dish.id} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-start">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectDish(dish);
                      onClose();
                    }}
                    className="w-20 h-16 rounded-sm overflow-hidden border border-stone-200 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                  >
                    <DishMedia dish={dish} aspectClass="w-full h-full" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-stone-500 truncate">
                      {dish.regionLabel} · {dish.nameVi}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDish(dish);
                        onClose();
                      }}
                      className="font-serif text-base font-semibold text-stone-900 hover:text-[#14532D] transition-colors text-left mt-0.5 flex items-center gap-1 cursor-pointer"
                    >
                      <span className="truncate">{dish.nameZh}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </button>
                    <p className="text-xs text-stone-600 mt-1 line-clamp-2">{dish.pairingNote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveDish(dish.id)}
                    aria-label={`從清單移除 ${dish.nameZh}`}
                    className="w-9 h-9 flex items-center justify-center rounded-md text-stone-400 hover:text-[#9A3412] hover:bg-stone-200/50 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {savedDishes.length > 0 && (
          <div className="p-6 border-t border-stone-200 bg-[#F7F4EE] space-y-3">
            <button
              type="button"
              onClick={handleCopyList}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-[#14532D] hover:bg-[#0F3F22] text-[#FBF9F5] text-sm font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>已複製繁體中文品嚐清單</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>複製清單作為旅遊筆記</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="w-full py-2 text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
            >
              清空全部收藏
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
