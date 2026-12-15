export type RegionKey = 'all' | 'north' | 'central' | 'south' | 'drinks';

export interface FlavorProfile {
  umami: number; // 1-5
  acidity: number; // 1-5
  herbal: number; // 1-5
  spice: number; // 1-5
}

export interface DishItem {
  id: string;
  catalogNumber: string;
  nameZh: string;
  nameVi: string;
  regionKey: Exclude<RegionKey, 'all'>;
  regionLabel: string;
  categoryLabel: string;
  prepTime: string;
  image?: string;
  imageCaption?: string;
  illustrationType?: 'banh-xeo' | 'ca-phe-trung';
  summary: string;
  provenance: string;
  ingredients: string[];
  tastingRitual: string[];
  pairingNote: string;
  flavorProfile: FlavorProfile;
  isLead?: boolean;
}

export interface RegionGuide {
  key: 'north' | 'central' | 'south';
  index: string;
  title: string;
  subtitle: string;
  climateAndHistory: string;
  culinarySignature: string;
  keyPantry: {
    nameZh: string;
    nameVi: string;
    role: string;
  }[];
  signatureDishes: string[];
  pullQuote: string;
}

export interface AromaticItem {
  id: string;
  index: string;
  nameZh: string;
  nameVi: string;
  origin: string;
  description: string;
  pairing: string;
  emblem: 'fish-sauce' | 'herbs' | 'star-anise' | 'lime' | 'rice-paper' | 'coffee';
}

export const DISHES: DishItem[] = [
  {
    id: 'pho-bo',
    catalogNumber: '圖錄 01',
    nameZh: '越式牛肉河粉',
    nameVi: 'Phở Bò',
    regionKey: 'north',
    regionLabel: '北越 · 河內',
    categoryLabel: '湯粉工藝',
    prepTime: '牛骨慢熬 8 小時',
    image: '/src/assets/images/hero_pho_spread_1797320050242.jpg',
    imageCaption: '圖 01 — 河內傳統牛肉河粉席面，佐以刺芹、泰國九層塔、青檸角與指天椒。',
    summary:
      '誕生於二十世紀初紅河三角洲的國民湯粉。以炭烤老薑與紅蔥頭引出牛骨清湯的純淨琥珀色澤，搭配滑順米漿扁河粉，展現北越料理極致克制卻深邃的鮮味美學。',
    provenance:
      '二十世紀初發源於河內與南定省一帶，早年由挑擔小販沿街叫賣。河內正統做法講究湯清味醇、油脂少而香氣聚，僅以蔥花、香菜與少許黑胡椒點綴；傳入南越後則演化出搭配九層塔、豆芽與甜麵醬的豐盛吃法。',
    ingredients: [
      '牛大骨與牛腩慢火熬製高湯',
      '炭烤老薑、紅蔥頭與八角、肉桂、草果',
      '手工米漿扁河粉（Bánh Phở）',
      '生牛肉片（Tái）與熟牛腩（Nạm）',
      '刺芹（Ngò Gai）、蔥段與青檸角',
    ],
    tastingRitual: [
      '上桌後先舀一匙未調味的原湯，品嚐八角、草果與牛骨交織的純粹甘甜。',
      '擠入半顆新鮮青檸汁提亮湯底，並依喜好手撕刺芹或九層塔拌入熱湯逼出精油香氣。',
      '可搭配一根炸油條（Quẩy）浸潤湯汁，或佐以醋漬大蒜切片平衡濃郁肉香。',
    ],
    pairingNote: '建議搭配河內街邊現泡冰蓮花茶（Trà Đá），清爽解膩。',
    flavorProfile: { umami: 5, acidity: 3, herbal: 4, spice: 2 },
    isLead: true,
  },
  {
    id: 'banh-mi',
    catalogNumber: '圖錄 02',
    nameZh: '越式法國麵包',
    nameVi: 'Bánh Mì',
    regionKey: 'south',
    regionLabel: '南越 · 西貢',
    categoryLabel: '街頭烘焙',
    prepTime: '現烤酥脆短棍',
    image: '/src/assets/images/dish_banh_mi_1797320049335.jpg',
    imageCaption: '圖 02 — 外殼極薄酥脆的越式長棍夾入豬肝醬、炭烤五花肉與酸甜醃蘿蔔絲。',
    summary:
      '法式烘焙技藝與越南街頭風味的世紀結晶。揉合米粉製作出外殼薄脆如紙、內裡輕盈蓬鬆的短棍麵包，夾入濃郁豬肝醬、炭烤五花肉與爽脆酸甜蘿蔔絲，一口咬下盡是層次。',
    provenance:
      '十九世紀法式長棍傳入中南半島後，越南麵包師傅調整配方，加入粘米粉並提高含水量，烘烤出更輕盈酥脆的「Bánh Mì」。1950 年代末西貢出現專賣夾餡麵包的攤位，成為跨越階級的日常國民美食。',
    ingredients: [
      '米漿調和輕盈脆皮短棍麵包',
      '自製法式風味豬肝抹醬（Patê）與蛋黃醬',
      '蜜汁炭烤豬肉片或越式扎肉（Chả Lụa）',
      '白醋糖漬白蘿蔔與紅蘿蔔絲（Đồ Chua）',
      '新鮮香菜梗、小黃瓜長條與紅辣椒片',
    ],
    tastingRitual: [
      '剛出爐微溫時趁脆享用，感受外皮酥裂與內裡鬆軟的鮮明對比。',
      '咬下時確保同時包含濃醇肝醬、鹹香烤肉與酸甜醃菜，五味在口中達成平衡。',
      '正統吃法常淋上數滴純魚露醬油與現磨黑胡椒增添鹹鮮尾韻。',
    ],
    pairingNote: '西貢清晨最經典的組合：一份熱騰騰的 Bánh Mì 配上一杯冰煉乳咖啡。',
    flavorProfile: { umami: 4, acidity: 4, herbal: 3, spice: 3 },
  },
  {
    id: 'bun-cha',
    catalogNumber: '圖錄 03',
    nameZh: '河內烤豬肉米線',
    nameVi: 'Bún Chả',
    regionKey: 'north',
    regionLabel: '北越 · 河內',
    categoryLabel: '炭火燻烤',
    prepTime: '炭烤入味 45 分鐘',
    image: '/src/assets/images/dish_bun_cha_1797320050441.jpg',
    imageCaption: '圖 03 — 炭火炙烤的豬肉丸與五花肉泡入溫熱魚露甜酸湯汁，旁附竹篩米線與香草。',
    summary:
      '河內老城區午後最迷人的煙火氣息。將魚露與焦糖醃漬的五花肉片與手打豬肉丸以木炭直火烤至邊緣微焦，浸入溫熱的糖醋魚露碗中，搭配潔白米線與整籃紫蘇、生菜同食。',
    provenance:
      '深植於河內庶民生活的午餐名物，據信與紅河流域豐富的稻作及漁產文化相伴而生。不同於南越烤肉乾拌米線，河內 Bún Chả 堅持將炭烤肉塊浸入「溫熱」的魚露湯碗中上桌，使油脂香氣融入酸甜湯底。',
    ingredients: [
      '手剁梅花豬肉丸（Chả Viên）與五花肉片（Chả Miếng）',
      '魚露、黑糖漿、紅蔥頭與蒜末醃料',
      '溫熱酸甜魚露沾汁與脆口醃青木瓜片',
      '細條水洗白米線（Bún）',
      '紫蘇葉（Tía Tô）、薄荷、魚腥草與嫩生菜',
    ],
    tastingRitual: [
      '用筷子夾起一小撮白米線與幾片新鮮紫蘇葉，直接浸入溫熱的炭烤肉汁碗中吸附湯汁。',
      '連同微焦多汁的五花肉與脆口醃青木瓜一同入口，感受煙燻肉香與酸爽清香的對比。',
      '內行老饕常加點一盤金黃酥脆的蟹肉炸春捲（Nem Cua Bể）沾同一碗湯汁享用。',
    ],
    pairingNote: '適合搭配微酸清涼的梅子冰飲（Nước Sấu）或河內生啤（Bia Hơi）。',
    flavorProfile: { umami: 5, acidity: 4, herbal: 4, spice: 2 },
  },
  {
    id: 'bun-bo-hue',
    catalogNumber: '圖錄 04',
    nameZh: '順化牛肉米線',
    nameVi: 'Bún Bò Huế',
    regionKey: 'central',
    regionLabel: '中越 · 順化',
    categoryLabel: '宮廷濃湯',
    prepTime: '香茅蝦醬慢燉 6 小時',
    image: '/src/assets/images/dish_bun_bo_hue_1797320051669.jpg',
    imageCaption: '圖 04 — 紅潤醇厚的香茅蝦醬牛骨湯頭搭配粗圓米線、牛腱心與細切香蕉花絲。',
    summary:
      '源自越南古都順化的豪邁名湯，展現昔日阮朝宮廷料理的繁複底蘊。湯頭豪邁投入拍碎香茅、胭脂樹籽油與發酵順化蝦醬，呈現飽滿橘紅色澤與辛香厚韻，搭配彈牙粗圓米線與慢燉牛腱。',
    provenance:
      '順化曾為阮朝皇室都城，御膳講究色彩豔麗、香料層次分明。當地人將發酵蝦醬（Mắm Ruốc）的深沉海味巧妙融入牛骨與豬蹄湯底，創造出截然不同於河內牛肉河粉的濃烈性格。',
    ingredients: [
      '牛腱肉、豬前蹄與豬血塊（Tiết）',
      '粗圓條米線（有別於扁平河粉）',
      '順化發酵蝦醬（Mắm Ruốc）與大量新鮮香茅',
      '胭脂樹籽辣椒油（Sa Tế）與紅蔥頭',
      '刨絲香蕉花（Hoa Chuối）、空心菜絲與肋排薄荷',
    ],
    tastingRitual: [
      '將盤中細切如絲的紫紅香蕉花與各色香草投入滾燙紅湯中微燙，保留微脆口感。',
      '舀入半匙順化辣椒醬（Sa Tế）並擠上青檸，讓果酸引出蝦醬與香茅的奔放層次。',
      '大口吸吮滑溜飽滿的粗米線，再品嚐燉至膠質軟糯的牛腱與豬腳。',
    ],
    pairingNote: '辣韻厚實，適合搭配冰涼的甜羅望子茶或淡雅菊花茶平衡熱度。',
    flavorProfile: { umami: 5, acidity: 3, herbal: 4, spice: 5 },
  },
  {
    id: 'goi-cuon',
    catalogNumber: '圖錄 05',
    nameZh: '越式鮮蝦生春捲',
    nameVi: 'Gỏi Cuốn',
    regionKey: 'south',
    regionLabel: '南越 · 湄公河流域',
    categoryLabel: '冷盤卷物',
    prepTime: '手工現捲 20 分鐘',
    image: '/src/assets/images/dish_goi_cuon_1797320050076.jpg',
    imageCaption: '圖 05 — 晶瑩剔透的米紙包裹鮮紅草蝦、細米線與新鮮香草，佐以香濃花生海鮮醬。',
    summary:
      '熱帶濕熱氣候下最清雅的餐桌藝術。以微濕即軟的極薄米紙，將整尾水煮鮮蝦、五花白切肉、細米線與韭菜薄荷緊實包裹，透出粉紅與翠綠交映的視覺美感，沾取濃郁花生海鮮醬入口。',
    provenance:
      '盛行於南越與湄公河三角洲一帶，當地盛產優質稻米製作韌性極佳的米紙（Bánh Tráng），加上四季不絕的香草園與河海鮮蝦，造就這道無油煙、強調食材原色與爽脆清香的代表前菜。',
    ingredients: [
      '日曬極薄越南米紙（Bánh Tráng）',
      '白灼去殼鮮蝦與切片水煮五花肉',
      '細絲白米線、生菜葉與翠綠韭菜段',
      '新鮮薄荷葉、九層塔與魚腥草',
      '慢炒花生碎、發酵豆瓣海鮮醬（Tương Đen）與醃蘿蔔絲',
    ],
    tastingRitual: [
      '春捲無須加熱，直接以手拿取或用筷子夾起，確保米紙維持微韌彈牙的濕潤度。',
      '先沾取少許溫熱微甜的花生海鮮醬（或酸甜魚露醬），讓濃香堅果味包覆清爽蔬菜。',
      '咬下時可同時品味草蝦的鮮甜、薄荷的清涼與韭菜的淡淡辛香。',
    ],
    pairingNote: '作為餐前開胃菜最為合宜，或搭配檸檬甘蔗汁（Nước Mía）。',
    flavorProfile: { umami: 3, acidity: 3, herbal: 5, spice: 1 },
  },
  {
    id: 'ca-phe-sua-da',
    catalogNumber: '圖錄 06',
    nameZh: '越式滴漏煉乳冰咖啡',
    nameVi: 'Cà Phê Sữa Đá',
    regionKey: 'drinks',
    regionLabel: '全越 · 西貢街頭',
    categoryLabel: '咖啡文化',
    prepTime: '鋼製濾壺慢滴 6 分鐘',
    image: '/src/assets/images/dish_ca_phe_sua_da_1797320052236.jpg',
    imageCaption: '圖 06 — 鋁製或白鐵滴漏壺緩緩萃取深焙咖啡，墜入杯底濃厚白色煉乳與冰塊之中。',
    summary:
      '越南街頭節奏的縮影。十九世紀法國傳教士引進咖啡種植，越南人則因鮮奶保存不易而改用濃稠甜煉乳，搭配中深焙羅布斯塔豆，以鋼製「Phin」滴漏壺緩慢滴落，交融出如絲絨般厚實苦甜的冰飲。',
    provenance:
      '西貢與邦美蜀高原是越南羅布斯塔咖啡的重鎮。深焙豆常以少許奶油與焦糖共同烘焙，呈現濃烈可可與堅果香氣；當高濃度的熱咖啡一滴滴墜入杯底的甜煉乳，再倒入裝滿碎冰的玻璃杯中，便成就了風靡全球的咖啡儀式。',
    ingredients: [
      '越南中深焙羅布斯塔（Robusta）粗研磨咖啡粉',
      '經典不鏽鋼 Phin 滴漏咖啡壺',
      '香甜濃稠全脂煉乳（Sữa Đặc）',
      '大塊手工鑿冰或透明水晶冰塊',
    ],
    tastingRitual: [
      '靜心等待約 5 至 6 分鐘，欣賞深褐色咖啡液從金屬濾壺細細滴落、在杯底形成雙層色澤。',
      '滴漏完畢後以長匙由下往上徹底攪拌，使煉乳完全融化於熱咖啡中。',
      '將調和後的咖啡液緩緩倒入盛滿冰塊的玻璃杯，即刻享用苦甘交織的冰涼醇厚。',
    ],
    pairingNote: '傳統咖啡館常免費附上一小杯冰茉莉花茶（Trà Đá）用來清口。',
    flavorProfile: { umami: 2, acidity: 1, herbal: 1, spice: 2 },
  },
  {
    id: 'banh-xeo',
    catalogNumber: '圖錄 07',
    nameZh: '越式香脆黃煎餅',
    nameVi: 'Bánh Xèo',
    regionKey: 'south',
    regionLabel: '南越 · 湄公河三角洲',
    categoryLabel: '鐵鍋熱煎',
    prepTime: '高溫脆煎 15 分鐘',
    illustrationType: 'banh-xeo',
    summary:
      '名稱「Xèo」源自米漿倒入熱油鍋時發出的「滋滋」聲響。以在來米粉、椰漿與薑黃粉調成金黃麵糊，平底鍋高溫煎至邊緣如蕾絲般酥脆，包裹鮮蝦、五花肉片與脆口綠豆芽對折上桌。',
    provenance:
      '由中越平定省發源，傳入南越後版圖變得巨大如圓月，並大量添入椰漿提升奶香與脆度。在湄公河三角洲，這道菜象徵家庭團聚與雨季的溫暖慰藉，常附上一大盤多達十餘種的野生香草葉。',
    ingredients: [
      '在來米粉、濃郁椰漿與天然薑黃粉麵糊',
      '帶殼小鮮蝦、薄切五花肉與綠豆芽菜',
      '翠綠青蔥段與熟綠豆仁',
      '大葉芥菜（Cải Xanh）、生菜與野生嫩香草',
      '稀釋酸甜魚露蒜蓉辣椒沾汁（Nước Mắm Pha）',
    ],
    tastingRitual: [
      '撕下一塊金黃脆餅，放在掌心攤開的大片芥菜葉或生菜葉上。',
      '依序放上薄荷、魚腥草與九層塔葉，像包春捲一樣將餅皮連同香草緊緊捲起。',
      '豪邁沾取酸甜魚露汁大口咬下，享受咔滋酥脆、椰香肉鮮與生菜清甜的絕妙平衡。',
    ],
    pairingNote: '微辛的芥菜葉最能襯托薑黃椰漿餅皮的香酥不膩。',
    flavorProfile: { umami: 4, acidity: 3, herbal: 5, spice: 2 },
  },
  {
    id: 'ca-phe-trung',
    catalogNumber: '圖錄 08',
    nameZh: '河內焦糖雞蛋咖啡',
    nameVi: 'Cà Phê Trứng',
    regionKey: 'drinks',
    regionLabel: '北越 · 河內老城區',
    categoryLabel: '經典熱飲',
    prepTime: '隔水保溫手打 10 分鐘',
    illustrationType: 'ca-phe-trung',
    summary:
      '1946 年誕生於河內索菲特傳奇大都會酒店的傳奇飲品。因戰後鮮奶短缺，調酒師阮文講靈機一動以新鮮蛋黃、砂糖與煉乳高速打發成綿密如提拉米蘇的奶霜，覆蓋在滾燙濃縮咖啡上。',
    provenance:
      '創始人阮文講先生離職後在河內老城區創立「Giảng Café」，將配方傳承至今。這杯咖啡通常坐落於一碗熱水之中保溫上桌，確保頂層的溫熱蛋奶霜保持輕盈絲滑而不帶絲毫蛋腥氣。',
    ingredients: [
      '新鮮土雞蛋黃與少許砂糖、香草精',
      '濃縮深焙越南黑咖啡（Cà Phê Đen）',
      '微量甜煉乳與可可粉裝飾',
      '保溫用熱水瓷碗',
    ],
    tastingRitual: [
      '切勿急於攪拌，先用小茶匙舀起一口上層溫熱、宛如焦糖卡士達的綿密蛋霜。',
      '接著傾斜杯身，讓底層苦香熱咖啡穿過蛋奶霜緩緩流入口中，感受冷熱與苦甜交融。',
      '亦可品嚐冰鎮版本，呈現如同液態咖啡慕斯的甜點風味。',
    ],
    pairingNote: '河內冬日陰雨午後的最佳暖心伴侶。',
    flavorProfile: { umami: 2, acidity: 1, herbal: 1, spice: 1 },
  },
];

export const REGIONS: RegionGuide[] = [
  {
    key: 'north',
    index: '地域 01',
    title: '北越 · 河內與紅河三角洲',
    subtitle: '內斂清雅、湯頭見真章的千年古都風味',
    climateAndHistory:
      '北越四季分明、冬季濕冷，孕育出重視溫熱湯水、講究食材原味與極致平衡的料理哲學。身為千年文化中心，河內飲食受到節制美學影響，極少使用過多糖分與濃厚辣椒，轉而以漫長火候提煉清澈骨湯，並善用黑胡椒、醋漬蒜頭與蒔蘿襯托鮮甜。',
    culinarySignature: '清湯原味 · 黑胡椒辛香 · 蒔蘿與紫蘇點綴 · 溫潤微鹹',
    keyPantry: [
      { nameZh: '河內純釀魚露', nameVi: 'Nước Mắm Nguyên Chất', role: '鹹鮮純淨，少糖少蒜' },
      { nameZh: '發酵蝦醬', nameVi: 'Mắm Tôm', role: '搭配炸豆腐米線的濃烈靈魂' },
      { nameZh: '酸梅果乾', nameVi: 'Quả Sấu', role: '夏季湯品與街頭冰飲的天然酸韻' },
      { nameZh: '新鮮蒔蘿', nameVi: 'Thì Là', role: '河內鱧魚鍋（Chả Cá）必備香草' },
    ],
    signatureDishes: ['越式牛肉河粉 Phở Bò', '河內烤豬肉米線 Bún Chả', '焦糖雞蛋咖啡 Cà Phê Trứng'],
    pullQuote: '「北越的一碗湯粉，不靠濃烈醬汁掩飾，而是以八小時微火守候出如清茶般的琥珀醇香。」',
  },
  {
    key: 'central',
    index: '地域 02',
    title: '中越 · 順化古都與海岸山林',
    subtitle: '承襲阮朝御膳遺風，色澤濃豔、辛香奔放的宮廷底蘊',
    climateAndHistory:
      '中越地形狹長、背山面海且氣候炎熱多風，造就了越南最講究辣度與視覺工藝的菜系。曾為阮朝皇室都城的順化（Huế），將精巧細膩的宮廷點心與大量香茅、紅蔥頭、辣椒油和海蝦發酵醬結合，呈現出濃郁鮮明、層次堆疊的味覺張力。',
    culinarySignature: '辛香辣韻 · 胭脂樹籽赤色 · 發酵海味 · 精緻米粿工藝',
    keyPantry: [
      { nameZh: '順化發酵蝦醬', nameVi: 'Mắm Ruốc', role: '熬煮順化牛肉米線的深沉鮮味基底' },
      { nameZh: '新鮮香茅與小辣椒', nameVi: 'Sả & Ớt Xiêm', role: '驅除濕氣、建構濃烈辛香骨架' },
      { nameZh: '胭脂樹籽油', nameVi: 'Dầu Điều', role: '賦予湯頭與拌麵天然瑰麗赤紅色澤' },
      { nameZh: '細滑粘米漿', nameVi: 'Bột Gạo', role: '蒸製水晶蝦餃、萍餅等宮廷小點' },
    ],
    signatureDishes: ['順化牛肉米線 Bún Bò Huế', '會安高樓麵 Cao Lầu', '順化水晶蒸米粿 Bánh Bèo'],
    pullQuote: '「在順化，每一道街邊小食都留存著御膳房的講究——色彩要赤紅鮮明，香氣要穿過香茅直抵人心。」',
  },
  {
    key: 'south',
    index: '地域 03',
    title: '南越 · 西貢與湄公河三角洲',
    subtitle: '物產豐饒、香草滿盤、融會多元文化的熱帶饗宴',
    climateAndHistory:
      '擁有「越南糧倉」湄公河三角洲的南越，四季如夏、河網密布、漁獲與熱帶水果終年不絕。當地性格開朗包容，料理風格大方豪邁：高湯常加入冰糖與烤洋蔥增添甘甜，椰漿入菜普遍，且每一道主食皆會附上一大籃新鮮采摘的十餘種野生香草。',
    culinarySignature: '甘甜圓潤 · 椰漿乳香 · 海量香草盤 · 酸甜魚露沾汁',
    keyPantry: [
      { nameZh: '新鮮椰漿與椰青水', nameVi: 'Nước Cốt Dừa', role: '燉肉、煎餅與甜品的溫潤乳香來源' },
      { nameZh: '棕櫚糖與冰糖', nameVi: 'Đường Thốt Nốt', role: '柔和鹹度並賦予焦糖琥珀色澤' },
      { nameZh: '羅望子果肉', nameVi: 'Me Chua', role: '酸湯火鍋與炒蟹料理的果酸靈魂' },
      { nameZh: '百草香草籃', nameVi: 'Rau Sống', role: '刺芹、魚腥草、薄荷與香蕉花同盤上桌' },
    ],
    signatureDishes: ['越式法國麵包 Bánh Mì', '鮮蝦生春捲 Gỏi Cuốn', '越式香脆黃煎餅 Bánh Xèo'],
    pullQuote: '「西貢餐桌上的主角從不只有肉與粉，那一盤翠綠繁茂、香氣各異的生鮮香草，才是南越人熱愛自然的禮讚。」',
  },
];

export const AROMATICS: AromaticItem[] = [
  {
    id: 'nuoc-mam',
    index: '香料 01',
    nameZh: '富國島琥珀魚露',
    nameVi: 'Nước Mắm',
    origin: '富國島、潘切傳統木桶釀造',
    description:
      '以野生黑鯷魚與粗海鹽按 3:1 比例封存於巨型木桶中，歷經十二個月以上自然發酵萃取的第一道原汁（Nước Mắm Nhỉ），色澤如琥珀般晶瑩，提供越式料理最核心的「鮮（Umami）」底氣。',
    pairing: '加入青檸汁、蒜末、指天椒與蔗糖調勻，即是萬用越式沾汁 Nước Chấm。',
    emblem: 'fish-sauce',
  },
  {
    id: 'rau-thom',
    index: '香料 02',
    nameZh: '越式香草群像',
    nameVi: 'Rau Thơm',
    origin: '紅河與湄公河沖積平原',
    description:
      '越南料理中不可或缺的綠色交響曲：帶著強烈柑橘氣息的鋸齒狀「刺芹」（Ngò Gai）、溫潤微辛的「泰國九層塔」（Húng Quế）、清涼的「薄荷」（Húng Lủi）以及微腥卻解膩的「魚腥草」（Diếp Cá）。',
    pairing: '全數生鮮上桌，由食客於動筷前親手撕碎拌入熱湯或裹入春捲，釋放最新鮮植物精油。',
    emblem: 'herbs',
  },
  {
    id: 'que-hoi',
    index: '香料 03',
    nameZh: '乾焙八角與清化肉桂',
    nameVi: 'Quế & Hồi',
    origin: '諒山省八角林、清化省高山肉桂',
    description:
      '不同於東南亞其他菜系偏重濕香料，北越湯底大量運用乾鍋焙香的八角、肉桂、草果與丁香。透過高溫乾焙喚醒木質辛香，再與烤焦老薑一同熬出清澈而立體的溫暖湯韻。',
    pairing: '越式牛肉河粉與越式紅燒牛腩（Bò Kho）不可或缺的骨架香氣。',
    emblem: 'star-anise',
  },
  {
    id: 'chanh-me',
    index: '香料 04',
    nameZh: '青檸與羅望子果酸',
    nameVi: 'Chanh & Me',
    origin: '南越果園與街市',
    description:
      '越南菜的酸度並非單一刺激的醋酸，而是講求「清亮果酸」與「溫厚發酵酸」的並存。新鮮綠皮青檸提供瞬間醒神的柑橘酸香；羅望子則賦予熱帶燉湯圓潤深邃的酸甜厚度。',
    pairing: '上桌前擠入熱湯的半顆青檸，是喚醒整碗河粉生命力的最後一筆。',
    emblem: 'lime',
  },
  {
    id: 'banh-trang',
    index: '香料 05',
    nameZh: '日曬米紙與水磨米線',
    nameVi: 'Bánh Tráng & Bún',
    origin: '西寧省盞盤鎮米紙工藝',
    description:
      '稻米文化在越南演化出令人驚嘆的形態：將陳米磨漿蒸熟後攤鋪於竹蓆上日光曬乾，成為晶瑩韌實的米紙；或是擠壓入沸水成為細滑彈牙的米線，承載湯汁與各色餡料。',
    pairing: '西寧省傳統米紙僅需輕沾露水或微溫開水數秒，即可柔軟包捲而不破。',
    emblem: 'rice-paper',
  },
  {
    id: 'ca-phe',
    index: '香料 06',
    nameZh: '高原羅布斯塔滴漏豆',
    nameVi: 'Cà Phê Phin',
    origin: '西原高原邦美蜀',
    description:
      '越南為全球第二大咖啡出口國，其深焙羅布斯塔豆擁有兩倍於阿拉比卡的咖啡因與濃厚苦醇，搭配不鏽鋼 Phin 滴漏壺的慢速滲透萃取，造就出極具辨識度的焦糖苦韻與厚實酒體。',
    pairing: '與濃縮甜煉乳或打發新鮮蛋黃完美契合，是城市街道最日常的片刻安靜。',
    emblem: 'coffee',
  },
];
