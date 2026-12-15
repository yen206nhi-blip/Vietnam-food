import React, { useEffect } from 'react';
import { X, Bookmark, Check } from 'lucide-react';
import { DishItem } from '../data/vietnameseCuisine';
import { DishMedia } from './DishMedia';

interface DishDetailModalProps {
  dish: DishItem | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

const FLAVOR_LABELS: { key: keyof DishItem['flavorProfile']; label: string }[] = [
  { key: 'umami', label: '鮮醇底蘊' },
  { key: 'acidity', label: '果酸提味' },
  { key: 'herbal', label: '香草層次' },
  { key: 'spice', label: '辛辣暖度' },
];

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  isSaved,
  onToggleSave,
  onClose,
}) => {
  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FBF9F5] border border-stone-300 rounded-lg shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Utility Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-[#F7F4EE]">
          <div className="flex items-center gap-2 text-xs text-stone-500 tabular-nums">
            <span className="font-mono">{dish.catalogNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.regionLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉詳情視窗"
            className="w-10 h-10 flex items-center justify-center rounded-md text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-md overflow-hidden border border-stone-200">
                <DishMedia dish={dish} aspectClass="aspect-[4/3]" />
              </div>
              {dish.imageCaption && (
                <p className="text-xs font-serif italic text-stone-500 leading-relaxed">
                  {dish.imageCaption}
                </p>
              )}
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-sm font-serif italic text-[#9A3412] tracking-wide">
                  {dish.nameVi}
                </p>
                <h2
                  id="dish-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-1 text-balance"
                >
                  {dish.nameZh}
                </h2>
              </div>

              <p className="text-base text-stone-700 leading-relaxed">{dish.summary}</p>

              {/* Flavor Matrix */}
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <h3 className="text-xs font-medium text-stone-500 tracking-wider">味覺比例圖譜</h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {FLAVOR_LABELS.map(({ key, label }) => {
                    const level = dish.flavorProfile[key];
                    return (
                      <div key={key} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-stone-700">
                          <span>{label}</span>
                          <span className="font-mono tabular-nums text-stone-500">{level}/5</span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-200 rounded-sm overflow-hidden">
                          <div
                            className="h-full bg-[#14532D] transition-all duration-300"
                            style={{ width: `${(level / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onToggleSave(dish.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    isSaved
                      ? 'bg-[#EBE6DF] text-[#14532D] border border-[#14532D]/30 hover:bg-[#E2DCD2]'
                      : 'bg-[#14532D] text-[#FBF9F5] hover:bg-[#0F3F22]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>已收錄至風味清單</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" />
                      <span>加入風味清單</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Provenance & Metadata Grid */}
          <div className="border-t border-stone-200 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-serif text-lg font-semibold text-stone-900">
                歷史淵源與風土脈絡
              </h3>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {dish.provenance}
              </p>
              <div className="pt-3 border-t border-stone-200/80">
                <p className="text-xs text-stone-500">工藝與火候</p>
                <p className="text-sm font-medium text-stone-900 mt-1">{dish.prepTime}</p>
              </div>
              <div className="pt-3 border-t border-stone-200/80">
                <p className="text-xs text-stone-500">佐餐建議</p>
                <p className="text-sm text-stone-800 mt-1 leading-relaxed">{dish.pairingNote}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-serif text-lg font-semibold text-stone-900 mb-3">
                  核心食材與香草配伍
                </h3>
                <dl className="divide-y divide-stone-200 border-y border-stone-200">
                  {dish.ingredients.map((item, idx) => (
                    <div key={item} className="py-2.5 flex items-baseline gap-4 text-sm">
                      <dt className="font-mono text-xs text-stone-400 tabular-nums shrink-0">
                        0{idx + 1}
                      </dt>
                      <dd className="text-stone-800">{item}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold text-stone-900 mb-3">
                  地道品嚐禮儀
                </h3>
                <ol className="space-y-3">
                  {dish.tastingRitual.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-stone-700 leading-relaxed">
                      <span className="font-mono text-xs text-[#9A3412] font-medium tabular-nums mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
