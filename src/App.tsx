import React, { useState, useEffect, useMemo } from 'react';
import { Bookmark, Check, Search, ArrowUpRight } from 'lucide-react';
import {
  DISHES,
  REGIONS,
  AROMATICS,
  DishItem,
  RegionKey,
} from './data/vietnameseCuisine';
import { Header } from './components/Header';
import { DishMedia } from './components/DishMedia';
import { AromaticEmblem } from './components/DishIllustration';
import { DishDetailModal } from './components/DishDetailModal';
import { TastingNotebookDrawer } from './components/TastingNotebookDrawer';

const STORAGE_KEY = 'vietnam-culinary-saved-dishes-v1';

const FILTER_OPTIONS: { key: RegionKey; label: string }[] = [
  { key: 'all', label: '全部佳餚' },
  { key: 'north', label: '北越 · 河內' },
  { key: 'central', label: '中越 · 順化' },
  { key: 'south', label: '南越 · 西貢' },
  { key: 'drinks', label: '咖啡與飲品' },
];

const FIVE_ELEMENTS = [
  { flavor: '辛辣 · 金', ingredient: '生薑、指天椒、黑胡椒', note: '驅寒醒胃，賦予湯底立體暖意' },
  { flavor: '酸爽 · 木', ingredient: '青檸、羅望子、酸梅', note: '提亮鮮味，平衡肉脂厚重感' },
  { flavor: '鹹鮮 · 水', ingredient: '純釀魚露、順化蝦醬', note: '天然發酵胺基酸，構築深沉底蘊' },
  { flavor: '微苦 · 火', ingredient: '苦瓜、焦糖、深焙咖啡', note: '清火解膩，留下悠長回甘尾韻' },
  { flavor: '甘甜 · 土', ingredient: '椰漿、冰糖、棕櫚糖', note: '圓潤調和五味，令入口溫柔滑順' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<RegionKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegionTab, setActiveRegionTab] = useState<'north' | 'central' | 'south'>('north');
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return ['pho-bo', 'ca-phe-sua-da'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [savedIds]);

  const toggleSaveDish = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DISHES.filter((dish) => {
      const matchesRegion = activeFilter === 'all' || dish.regionKey === activeFilter;
      if (!matchesRegion) return false;
      if (!query) return true;
      return (
        dish.nameZh.toLowerCase().includes(query) ||
        dish.nameVi.toLowerCase().includes(query) ||
        dish.summary.toLowerCase().includes(query) ||
        dish.ingredients.some((ing) => ing.toLowerCase().includes(query))
      );
    });
  }, [activeFilter, searchQuery]);

  const showLeadSplit = activeFilter === 'all' && searchQuery.trim() === '' && filteredDishes.length > 0;
  const leadDish = showLeadSplit ? filteredDishes[0] : null;
  const gridDishes = showLeadSplit ? filteredDishes.slice(1) : filteredDishes;

  const activeRegion = REGIONS.find((r) => r.key === activeRegionTab) ?? REGIONS[0];
  const savedDishes = DISHES.filter((d) => savedIds.includes(d.id));

  return (
    <div id="top" className="min-h-screen bg-[#F7F4EE] text-stone-900 flex flex-col">
      <Header savedCount={savedIds.length} onOpenNotebook={() => setIsNotebookOpen(true)} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-xs tracking-widest text-stone-500">
                  第一輯 · 越南飲食文化典藏 · 北中南三地風味
                </p>

                <h1
                  className="font-serif font-semibold text-stone-900 leading-[1.22] tracking-tight text-balance"
                  style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
                >
                  從河內街角到西貢夜市的千年味覺詩篇
                </h1>

                <p className="text-base text-stone-700 leading-[1.75] max-w-[65ch]">
                  越南料理以稻米為骨、魚露為魂，善用生鮮香草與清亮果酸調和「酸、甜、苦、辣、鹹」五味平衡。本誌收錄北越清雅、中越辛香與南越豐饒的代表名菜，邀您細讀舌尖上的中南半島風土。
                </p>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#dishes"
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-[#14532D] hover:bg-[#0F3F22] text-[#FBF9F5] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EE]"
                >
                  瀏覽經典料理
                </a>
                <a
                  href="#regions"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-800 hover:text-[#9A3412] underline underline-offset-8 decoration-stone-400 transition-colors whitespace-nowrap shrink-0 py-2"
                >
                  <span>探索南北風味地圖</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Hero Photography */}
            <div className="lg:col-span-7 flex flex-col">
              <figure className="flex-1 flex flex-col">
                <div className="relative flex-1 min-h-[280px] lg:min-h-[440px] rounded-md overflow-hidden border border-stone-300/80 bg-[#EBE6DF]">
                  <img
                    src="/src/assets/images/hero_pho_spread_1797320050242.jpg"
                    alt="河內傳統牛肉河粉（Phở Bò）與新鮮香草佐料席面"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover lg:h-full"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-stone-500 mt-3">
                  圖 01 — 河內傳統牛肉河粉席面，以八小時牛骨清湯搭配刺芹、泰國九層塔、青檸角與指天椒。
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Operational / Archival Summary Ribbon */}
          <div className="mt-12 lg:mt-16 border-y border-stone-300/80 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-300/80">
            <div className="py-5 px-4 lg:px-6">
              <p className="font-mono text-2xl font-medium text-stone-900 tabular-nums">03</p>
              <p className="text-xs text-stone-500 mt-1">大地理菜系 · 北中南風土</p>
            </div>
            <div className="py-5 px-4 lg:px-6">
              <p className="font-mono text-2xl font-medium text-stone-900 tabular-nums">08</p>
              <p className="text-xs text-stone-500 mt-1">道代表名菜 · 街頭至御膳</p>
            </div>
            <div className="py-5 px-4 lg:px-6">
              <p className="font-mono text-2xl font-medium text-stone-900 tabular-nums">05</p>
              <p className="text-xs text-stone-500 mt-1">味平衡哲學 · 五行調和</p>
            </div>
            <div className="py-5 px-4 lg:px-6">
              <p className="font-mono text-2xl font-medium text-stone-900 tabular-nums">06</p>
              <p className="text-xs text-stone-500 mt-1">種靈魂香料 · 香草與魚露</p>
            </div>
          </div>
        </section>

        {/* SECTION 1: DISH CATALOG */}
        <section id="dishes" className="max-w-[1200px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-300/80">
            <div className="space-y-2">
              <p className="text-xs tracking-widest text-[#9A3412] font-medium">
                01. 經典料理圖鑑
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-stone-900 text-balance">
                越南代表名菜與街頭食光
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋菜名、越南語或食材..."
                aria-label="搜尋越式料理"
                className="w-full pl-10 pr-4 py-2.5 min-h-[42px] bg-[#FBF9F5] border border-stone-300 rounded-md text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#14532D] focus:border-transparent"
              />
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex items-center gap-2 overflow-x-auto py-6"
            role="tablist"
            aria-label="按地域或類型篩選料理"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    isActive
                      ? 'bg-[#1C1917] text-[#FBF9F5]'
                      : 'bg-[#EBE6DF]/70 text-stone-700 hover:bg-[#EBE6DF] hover:text-stone-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Empty Search State */}
          {filteredDishes.length === 0 ? (
            <div className="py-16 text-center bg-[#FBF9F5] border border-stone-300/70 rounded-lg space-y-4">
              <p className="font-serif text-xl text-stone-800">
                找不到符合「{searchQuery}」的料理紀錄
              </p>
              <p className="text-sm text-stone-500">
                您可以嘗試搜尋「河粉」、「米線」、「春捲」、「魚露」或切換地域分類。
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 min-h-[40px] bg-[#14532D] text-[#FBF9F5] text-sm font-medium rounded-md hover:bg-[#0F3F22] transition-colors cursor-pointer"
              >
                顯示全部料理
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Tier 1: Lead Dish Feature (when viewing All without search) */}
              {leadDish && (
                <article className="group bg-[#FBF9F5] border border-stone-300/80 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 overflow-hidden">
                    <DishMedia dish={leadDish} aspectClass="aspect-[16/10] lg:h-full" />
                  </div>
                  <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs text-stone-500 tabular-nums">
                        <span className="font-mono text-[#9A3412] font-medium">
                          {leadDish.catalogNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{leadDish.regionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadDish.prepTime}</span>
                      </div>

                      <div>
                        <p className="font-serif italic text-sm text-stone-500">
                          {leadDish.nameVi}
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-1">
                          {leadDish.nameZh}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                        {leadDish.summary}
                      </p>

                      <p className="text-xs text-stone-500 leading-relaxed pt-2 border-t border-stone-200">
                        地道佐餐：{leadDish.pairingNote}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedDish(leadDish)}
                        className="px-5 py-2.5 min-h-[42px] bg-[#1C1917] hover:bg-stone-800 text-[#FBF9F5] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                      >
                        查看典故與吃法
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveDish(leadDish.id)}
                        aria-label={
                          savedIds.includes(leadDish.id)
                            ? `從清單移除 ${leadDish.nameZh}`
                            : `收藏 ${leadDish.nameZh}`
                        }
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                          savedIds.includes(leadDish.id)
                            ? 'bg-[#EBE6DF] border-[#14532D]/40 text-[#14532D]'
                            : 'bg-transparent border-stone-300 text-stone-700 hover:border-stone-500 hover:text-stone-900'
                        }`}
                      >
                        {savedIds.includes(leadDish.id) ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>已收藏</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-4 h-4" />
                            <span>加入清單</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Tier 2: Catalog Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {gridDishes.map((dish) => {
                  const isSaved = savedIds.includes(dish.id);
                  return (
                    <article
                      key={dish.id}
                      className="group bg-[#FBF9F5] border border-stone-300/80 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-stone-400"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedDish(dish)}
                          className="w-full text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                        >
                          <DishMedia dish={dish} aspectClass="aspect-[4/3]" />
                        </button>

                        <div className="p-6 space-y-3">
                          <div className="flex items-center gap-2 text-xs text-stone-500 tabular-nums truncate">
                            <span className="font-mono text-[#9A3412] font-medium">
                              {dish.catalogNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{dish.regionLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{dish.categoryLabel}</span>
                          </div>

                          <div>
                            <p className="font-serif italic text-xs text-stone-500">
                              {dish.nameVi}
                            </p>
                            <h3 className="font-serif text-xl font-semibold text-stone-900 mt-0.5">
                              <button
                                type="button"
                                onClick={() => setSelectedDish(dish)}
                                className="hover:text-[#14532D] transition-colors text-left cursor-pointer"
                              >
                                {dish.nameZh}
                              </button>
                            </h3>
                          </div>

                          <p className="text-sm text-stone-700 leading-relaxed line-clamp-3">
                            {dish.summary}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-stone-200/80 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedDish(dish)}
                          className="text-sm font-medium text-stone-900 hover:text-[#9A3412] transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer py-1"
                        >
                          <span>詳閱食記</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleSaveDish(dish.id)}
                          aria-label={isSaved ? `取消收藏 ${dish.nameZh}` : `收藏 ${dish.nameZh}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSaved
                              ? 'bg-[#EBE6DF] text-[#14532D]'
                              : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>已收錄</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" />
                              <span>收藏</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* SECTION 2: REGIONAL CULINARY GEOGRAPHY */}
        <section id="regions" className="border-t border-stone-300/80 bg-[#FBF9F5]">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-20 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs tracking-widest text-[#9A3412] font-medium">
                  02. 南北風味地理誌
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-stone-900 text-balance">
                  狹長國土孕育的三種性格
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  越南國土呈狹長 S 型，由北至南橫跨一千六百餘公里。氣候、地形與歷史政權的流轉，造就出北、中、南截然不同的味覺美學。
                </p>
              </div>

              {/* Region Chapter Tabs */}
              <div className="flex items-center gap-1 p-1 bg-[#EBE6DF] rounded-lg shrink-0 self-start md:self-auto">
                {REGIONS.map((region) => {
                  const active = region.key === activeRegionTab;
                  const shortLabel =
                    region.key === 'north'
                      ? '北越 · 河內'
                      : region.key === 'central'
                        ? '中越 · 順化'
                        : '南越 · 西貢';
                  return (
                    <button
                      key={region.key}
                      type="button"
                      onClick={() => setActiveRegionTab(region.key)}
                      className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                        active
                          ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric 70/30 Curatorial Reading Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4 border-t border-stone-200">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-stone-500 tabular-nums">
                    {activeRegion.index}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                    {activeRegion.title}
                  </h3>
                  <p className="text-sm text-[#9A3412] font-medium">{activeRegion.subtitle}</p>
                </div>

                <p className="text-base text-stone-700 leading-[1.85] max-w-[65ch] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-stone-900">
                  {activeRegion.climateAndHistory}
                </p>

                {/* Editorial Pull Quote (Top/Bottom hairline dividers, no left accent border) */}
                <blockquote className="py-6 border-y border-stone-300/80 text-center px-4">
                  <p className="font-serif italic text-xl sm:text-2xl text-stone-800 leading-relaxed text-balance">
                    {activeRegion.pullQuote}
                  </p>
                </blockquote>

                <div className="space-y-2">
                  <p className="text-xs text-stone-500 tracking-wider">味覺特徵關鍵詞</p>
                  <p className="text-sm font-medium text-stone-900">
                    {activeRegion.culinarySignature}
                  </p>
                </div>
              </div>

              {/* Margin Pantry & Signature Dishes Sidebar */}
              <aside className="lg:col-span-5 space-y-8 lg:pl-8 lg:border-l lg:border-stone-200">
                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-4">
                    地方常備調味料與香草
                  </h4>
                  <dl className="divide-y divide-stone-200 border-y border-stone-200">
                    {activeRegion.keyPantry.map((pantry) => (
                      <div key={pantry.nameZh} className="py-3.5 space-y-1">
                        <dt className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-medium text-stone-900">
                            {pantry.nameZh}
                          </span>
                          <span className="font-serif italic text-xs text-stone-500">
                            {pantry.nameVi}
                          </span>
                        </dt>
                        <dd className="text-xs text-stone-600 leading-relaxed">{pantry.role}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-3">
                    當地必嚐代表作
                  </h4>
                  <ul className="space-y-2">
                    {activeRegion.signatureDishes.map((dishLabel, idx) => (
                      <li
                        key={dishLabel}
                        className="flex items-center gap-3 text-sm text-stone-800 py-1.5 border-b border-stone-200/60 last:border-b-0"
                      >
                        <span className="font-mono text-xs text-stone-400 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{dishLabel}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SECTION 3: SOUL OF AROMATICS */}
        <section id="aromatics" className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-20">
          <div className="space-y-2 pb-8 border-b border-stone-300/80 max-w-2xl">
            <p className="text-xs tracking-widest text-[#9A3412] font-medium">
              03. 靈魂香料與風土本味
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-stone-900 text-balance">
              構築越式美味的六大基石
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              若少了桌邊那一盤生鮮香草與那瓶琥珀色魚露，越南料理便失去了呼吸感。認識六樣走進越南廚房不可或缺的基礎風味。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-10">
            {AROMATICS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between pb-6 border-b border-stone-300/70 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-stone-500 tabular-nums">
                      {item.index} · {item.origin}
                    </span>
                    <AromaticEmblem emblem={item.emblem} />
                  </div>

                  <div>
                    <p className="font-serif italic text-xs text-[#9A3412]">{item.nameVi}</p>
                    <h3 className="font-serif text-xl font-semibold text-stone-900 mt-0.5">
                      {item.nameZh}
                    </h3>
                  </div>

                  <p className="text-sm text-stone-700 leading-relaxed">{item.description}</p>
                </div>

                <p className="text-xs text-stone-600 pt-3 border-t border-stone-200/80 leading-relaxed">
                  配伍應用：{item.pairing}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: FIVE ELEMENTS PHILOSOPHY */}
        <section id="philosophy" className="border-t border-stone-300/80 bg-[#EBE6DF]/60">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs tracking-widest text-[#9A3412] font-medium">
                  04. 飲食哲學與陰陽五味
                </p>
                <h2 className="font-serif text-3xl font-semibold text-stone-900 leading-snug text-balance">
                  一桌席面的陰陽調和之道
                </h2>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  越南傳統飲食深受東方五行與陰陽（Âm Dương）觀念薰陶：熱性烤肉必配涼性生菜與薄荷；偏寒的海鮮常佐生薑、紫蘇與辣椒暖胃。每一口都不追求單一味覺的霸道，而是讓五味同時在口中輕盈共鳴。
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-[#FBF9F5] border border-stone-300/80 rounded-lg divide-y divide-stone-200">
                  {FIVE_ELEMENTS.map((row) => (
                    <div
                      key={row.flavor}
                      className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-3 font-serif font-semibold text-sm text-[#14532D]">
                        {row.flavor}
                      </div>
                      <div className="sm:col-span-4 text-sm font-medium text-stone-900">
                        {row.ingredient}
                      </div>
                      <div className="sm:col-span-5 text-xs sm:text-sm text-stone-600">
                        {row.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-stone-300/80 bg-[#F7F4EE]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-serif text-lg font-semibold text-stone-900">越南風味誌</p>
            <p className="text-xs text-stone-500">
              越式經典料理與風土食材典藏指南 · 繁體中文版
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-stone-600">
            <a href="#dishes" className="hover:text-stone-900 transition-colors">
              經典名菜
            </a>
            <a href="#regions" className="hover:text-stone-900 transition-colors">
              南北風味
            </a>
            <a href="#aromatics" className="hover:text-stone-900 transition-colors">
              靈魂香料
            </a>
            <button
              type="button"
              onClick={() => setIsNotebookOpen(true)}
              className="hover:text-[#14532D] font-medium transition-colors cursor-pointer"
            >
              開啟我的風味清單 ({savedIds.length})
            </button>
          </div>
        </div>
      </footer>

      {/* DETAIL MODAL & SAVED NOTEBOOK DRAWER */}
      <DishDetailModal
        dish={selectedDish}
        isSaved={selectedDish ? savedIds.includes(selectedDish.id) : false}
        onToggleSave={toggleSaveDish}
        onClose={() => setSelectedDish(null)}
      />

      <TastingNotebookDrawer
        isOpen={isNotebookOpen}
        savedDishes={savedDishes}
        onClose={() => setIsNotebookOpen(false)}
        onRemoveDish={(id) => setSavedIds((prev) => prev.filter((item) => item !== id))}
        onClearAll={() => setSavedIds([])}
        onSelectDish={(dish) => setSelectedDish(dish)}
      />
    </div>
  );
}
