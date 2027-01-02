/* ============================================
   作品数据模块（核心内容文件）
   ────────────────────────────────────────────
   分类定义见下方 CATEGORIES，新增案例时：
   1. 复制任意一个作品对象，改 id 和 category
   2. 填写 zh / en 两套内容
   3. 封面图放 assets/img/ 后写 image: "文件名.jpg"
   ============================================ */

const CATEGORIES = {
  branding:  { zh: "企业定制", en: "Corporate" },
  logo:      { zh: "Logo",    en: "Logo" },
  card:      { zh: "名片",    en: "Business Cards" },
  poster:    { zh: "海报",    en: "Posters" },
  booklet:   { zh: "画册",    en: "Booklets" },
  packaging: { zh: "包装",    en: "Packaging" },
};

const WORKS = [
  {
    id: "elara-stationery",
    category: "branding",
    date: "2027-01-02",
    year: "2027",
    featured: true,
    cover: { image: "work-branding-2027.jpg" },
    tags: { zh: ["视觉识别", "印刷品"], en: ["Visual Identity", "Print"] },
    meta: {
      client: { zh: "企业定制", en: "Corporate Client" },
      role: { zh: "视觉设计 / 印刷统筹", en: "Visual Design / Print Coordination" },
    },
    zh: {
      title: "ELARA 企业定制视觉套系",
      summary:
        "一套企业办公用品视觉套系：DL 信封、A4 信纸、方形便签、圆形封口贴，米白 × 灰棕一套色，从设计到印刷一条线完成。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "客户需要一套能日常使用、又能体现品牌气质的办公用品。预算有限，但纸张质感不能廉价，所以设计上做减法，把成本留给纸张和工艺。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "整套物料共用一个米白 × 灰棕色系与星球标志：DL 信封（220×110mm）只在左下角放小标志，A4 信纸（210×297mm）顶部品牌区 + 底部页脚一行小字，方形便签（100×100mm）与圆形封口贴（Φ50mm）延续同一语言。信息层级控制在两档以内，靠留白和纸张本身说话，避免套系内部互相抢视觉。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "四件套成品如图：信封 ×2、信纸、便签、封口贴一次打样到位。印刷采用胶版纸四色印刷，不需要后道工艺，控制在预算内。",
          ],
          gallery: [
            {
              image: "work-branding-2027.jpg",
              label: "企业套系 · DL信封 / A4信纸 / 便签 / 封口贴",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "客户反馈纸张质感超出预期。反思：信封规格一开始没确认清楚，打样后才发现尺寸偏小，多打了一轮样。以后需求沟通阶段就把成品尺寸清单固定下来。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Corporate Stationery Set",
      summary:
        "A corporate office stationery suite: DL envelopes, A4 letterhead, a square memo pad and round envelope seals — one cream × taupe palette, designed and printed in one pipeline.",
      sections: [
        {
          heading: "Background",
          paras: [
            "The client needed everyday office supplies that still carried brand character. Budget was tight but paper quality was non-negotiable, so the design was simplified to leave room for stock and finishing.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "The whole suite shares one cream × taupe palette and the planet mark: DL envelopes (220×110mm) carry a small logo at the lower left, A4 letterhead (210×297mm) keeps a brand header and a one-line footer, and the memo pad (100×100mm) and round seals (Φ50mm) repeat the same language. Hierarchy stays within two levels — whitespace and stock do the talking, so no piece competes for attention.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "The four-piece set as produced: two envelopes, letterhead, memo pad and seals proofed in one round. Printed offset in four colors on uncoated stock — no special finishing, staying within budget.",
          ],
          gallery: [
            {
              image: "work-branding-2027.jpg",
              label: "Corporate suite · DL envelope / A4 letterhead / memo pad / seal",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "The client was happy with the paper quality. Lesson learned: envelope sizes weren't confirmed early enough, costing an extra proofing round. Next time, lock the dimension list during briefing.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-logo",
    category: "logo",
    date: "2026-12-15",
    year: "2026",
    featured: false,
    cover: { image: "work-logo.jpg" },
    tags: { zh: ["Logo", "字体设计"], en: ["Logo", "Lettering"] },
    meta: {
      client: { zh: "个人项目", en: "Personal Project" },
      role: { zh: "独立设计", en: "Independent Design" },
    },
    zh: {
      title: "ELARA Logo 设计提案",
      summary:
        "为自己的品牌做一套 Logo 提案：三个图形方向的探索，以及字标与图形标组合的最终方案。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "给自己品牌定一套 Logo：既要能用在小尺寸的名片上，也要能印在包装盒这种大面上。这是给自己做设计，反而最容易纠结。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "探索了三个方向：几何图形标（适合缩放）、纯字标（气质沉稳）、图形+字标组合（应用最灵活）。最终选了组合方案，图形在名片上单独用，整套物料上用完整组合。",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #8a9bb8 0%, #4a5878 100%)",
              label: "方向 A：纯字标（被推翻）",
            },
          ],
        },
        {
          heading: "视觉呈现",
          paras: ["最终方案与最小尺寸测试。"],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #3d241c 0%, #c25e3a 100%)",
              label: "最小尺寸应用测试占位",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "Logo 已经在全站和名片、包装上实际使用。反思：给自己做设计的效率远低于给客户做，关键是提前写清楚使用场景清单，再动手画。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Logo Design Proposal",
      summary:
        "A logo proposal for my own brand: three graphic directions explored, ending in a combined wordmark + symbol system.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A logo for my own brand that works at business-card size and on large packaging surfaces. Designing for yourself is paradoxically the hardest to decide.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "Three directions: a geometric symbol (scales well), a pure wordmark (quiet and steady), and a combined lockup (most flexible in application). The combined system won — symbol alone on cards, full lockup elsewhere.",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #8a9bb8 0%, #4a5878 100%)",
              label: "Direction A: pure wordmark (rejected)",
            },
          ],
        },
        {
          heading: "Final Visuals",
          paras: ["The final system and minimum-size testing."],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #3d241c 0%, #c25e3a 100%)",
              label: "Minimum size test placeholder",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "The logo is now in actual use across this site, cards, and packaging. Reflection: listing usage scenarios before drawing anything would have saved days of second-guessing.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-business-card",
    category: "card",
    date: "2027-01-01",
    year: "2027",
    featured: true,
    cover: { image: "work-card-2027.jpg" },
    tags: { zh: ["名片", "特种纸"], en: ["Business Card", "Specialty Paper"] },
    meta: {
      client: { zh: "个人项目 · 已安排印刷", en: "Personal · Printed" },
      role: { zh: "设计 + 印刷", en: "Design + Printing" },
    },
    zh: {
      title: "ELARA 个人名片",
      summary:
        "一张自己用的名片，也是定制印刷服务的样品：灰棕双面设计，星球标志贯穿正反，90×54mm 特种纸印刷。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "名片是接设计活时递出去的第一张脸，索性把「设计 + 印刷」这条服务线也演示在名片本身上：正面左侧品牌竖色块、右侧信息区（姓名 / 电话 / 地址为示例占位），背面满版品牌宣言。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "正面左侧 30% 灰棕色块承载星球标志与 ELARA 字标，右侧米白纸色留出呼吸感，信息行配圆形小图标方便扫读；背面同一灰棕满版居中，星环标志 + DESIGN · PRINT 小字 + 品牌标语「设计大于创意，创意大于灵感」。正反两面共用一套米白 × 灰棕配色，字体全部大写。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "90×54mm 标准尺寸，正反两面成品设计如图。打样阶段重点校灰棕的灰度——屏幕上偏暖，纸上偏灰，微调后与预期一致。",
          ],
          gallery: [
            {
              image: "work-card-2027.jpg",
              label: "正面 / 背面 · 成品设计",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "特种纸手感更优，铜版纸价格便宜，可以根据自身需求进行纸张选择，需要精致的建议选择特种纸。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Personal Business Card",
      summary:
        "My own business card, doubling as a sample for the custom printing service: taupe two-sided design with a planet mark carried across front and back, 90×54mm on specialty stock.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A business card is the first thing you hand over, so I made it demonstrate the design-plus-printing service itself: a vertical brand block on the front left with an info panel on the right (name / phone / address are sample placeholders), and a full-bleed brand statement on the back.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "The front reserves a 30% taupe block for the planet mark and ELARA wordmark, while the cream paper area keeps room to breathe — each info row gets a small round icon for scannability. The back repeats the same taupe full-bleed with the orbit mark, DESIGN · PRINT letterspaced caption and the tagline. One cream × taupe palette across both sides, all caps throughout.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "90×54mm standard size, both sides shown as produced. The proof stage focused on the gray balance of the taupe — warmer on screen, grayer on paper — settled after one adjustment.",
          ],
          gallery: [
            {
              image: "work-card-2027.jpg",
              label: "Front / Back · Final design",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "Specialty stock feels better while coated stock costs less — choose by your needs. For a premium finish, we recommend specialty stock.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-poster",
    category: "poster",
    date: "2026-11-20",
    year: "2026",
    featured: true,
    cover: { image: "work-poster.jpg" },
    tags: { zh: ["海报", "字体排印"], en: ["Poster", "Typography"] },
    meta: {
      client: { zh: "自主练习", en: "Self-initiated" },
      role: { zh: "独立设计", en: "Independent Design" },
    },
    zh: {
      title: "ELARA 主题海报",
      summary:
        "一张以品牌名为主题的字形海报练习：大字标 + 几何图形构成，探索衬线字在海报上的张力。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "想检验自己「用尽量少的元素撑起一张海报」的想法：只用品牌字标和两个几何形状，不做任何插画。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "构图走「上重下轻」：字标压在画面上三分之一处，底部用形状群做视觉锚点。试过居中对称的版本，太像封面不像海报，放弃了。",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #8a9bb8 0%, #4a5878 100%)",
              label: "对称构图版本（被推翻）",
            },
          ],
        },
        {
          heading: "视觉呈现",
          paras: ["定稿海报与上墙效果。"],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #c25e3a 0%, #2a1d16 100%)",
              label: "上墙实拍占位 · 待替换",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "这张海报的构图逻辑后来被复用到了包装设计上。反思：海报练习的价值不在「好看」，而在建立一套可以反复调用的构图语汇。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Typography Poster",
      summary:
        "A poster exercise built around the brand wordmark: large type plus geometric shapes, testing the tension of serifs in poster format.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A test of the idea that a poster can hold with minimal elements: only the wordmark and two geometric shapes, no illustration.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "Top-heavy composition: the wordmark sits in the upper third, with a cluster of shapes anchoring the bottom. A centered symmetric version felt like a book cover, not a poster — rejected.",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #8a9bb8 0%, #4a5878 100%)",
              label: "Symmetric version (rejected)",
            },
          ],
        },
        {
          heading: "Final Visuals",
          paras: ["The final poster and how it looks on a wall."],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #c25e3a 0%, #2a1d16 100%)",
              label: "Wall shot placeholder",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "The compositional logic was later reused in packaging work. Reflection: poster exercises matter less for \"looking good\" than for building a reusable compositional vocabulary.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-flyer",
    category: "poster",
    date: "2027-01-01",
    year: "2027",
    featured: false,
    cover: { image: "work-flyer-2027.jpg" },
    tags: { zh: ["单页", "品牌宣传"], en: ["Flyer", "Brand Promotion"] },
    meta: {
      client: { zh: "个人项目 · 已安排印刷", en: "Personal · Printed" },
      role: { zh: "设计 + 印刷", en: "Design + Printing" },
    },
    zh: {
      title: "ELARA 宣传单页",
      summary:
        "一张双面宣传单页：正面讲服务与作品，背面整幅实景照片承载品牌主张，210×285mm 印刷尺寸。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "宣传单页是线下触达的第一媒介。这张单页把 Elara 的服务、作品与品牌主张压进一张纸：正面米白底做信息分区，背面整幅暖木实景照片留给品牌情绪，一页两面，各司其职。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "正面顶部是品牌区（星球标志 + ELARA + 「设计·印刷·灵感」），中部「设计服务」四宫格与「精选作品」图区依次排布，右侧竖排点缀「设计让生活多一点可能」；主标题「让品牌被看见，被记住」压住整页。背面白字直接压图，「好设计，让平凡的日子也闪闪发光」为视觉中心，01/02/03 三步流程与联系方式收尾。",
            "印刷尺寸特意用 210×285mm 而不是 A4 的 210×297mm——大度 16 开裁切更省纸，比例也更修长，是单页印刷的行业常用规格。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "210×285mm 双面成品设计如图。正面信息密度高，正文字号控制在 6pt 以上保证可读；背面文字全部压在照片暗部，保证对比度。",
          ],
          gallery: [
            {
              image: "work-flyer-2027.jpg",
              label: "正面 / 背面 · 成品设计",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "跨纸色的照片区块在打样时逐一对色，避免整体偏灰；大面积压图文字要预留网点补偿，否则深部细节容易糊。反思：单页正反两面的信息量要刻意拉开——正面给理性信息，背面给感性主张，两面都满反而失焦。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Promotional Flyer",
      summary:
        "A two-sided promotional flyer: services and works on the front, a full-bleed photo carrying the brand statement on the back, printed at 210×285mm.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A flyer is the first offline touchpoint. This one compresses Elara's services, works and brand statement into a single sheet: an off-white front for structured information, a full-bleed warm-wood photo on the back for brand emotion.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "The front stacks a brand header (planet mark + ELARA + 'Design · Print · Inspiration'), a four-tile service grid and a selected-works strip, with a vertical accent line on the right; the headline 'Get seen, get remembered' anchors the page. The back sets white type directly over the photo, centered on 'Good design makes ordinary days shine', closing with a 01/02/03 process and contact block.",
            "The print size is intentionally 210×285mm rather than A4's 210×297mm — the trimmed large-octavo format saves paper and gives a more elongated proportion, a common flyer standard.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "Both sides of the 210×285mm piece as produced. Dense front copy stays above 6pt for legibility; back-side text sits over the dark areas of the photo to keep contrast.",
          ],
          gallery: [
            {
              image: "work-flyer-2027.jpg",
              label: "Front / Back · Final design",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "Photo blocks crossing the fold were color-matched one by one at proofing to prevent an overall gray cast; large over-image type needs dot-gain compensation or fine detail clogs. Reflection: deliberately split the information load — front for facts, back for feeling; filling both sides equally loses focus.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-booklet",
    category: "booklet",
    date: "2026-11-05",
    year: "2026",
    featured: false,
    cover: { image: "work-booklet.jpg" },
    tags: { zh: ["画册", "骑马钉"], en: ["Booklet", "Saddle Stitch"] },
    meta: {
      client: { zh: "企业定制", en: "Corporate Client" },
      role: { zh: "版式设计 / 印刷统筹", en: "Layout / Print Coordination" },
    },
    zh: {
      title: "ELARA 品牌画册",
      summary:
        "12 页品牌介绍画册：骑马钉装订、跨页版式，重点是把画册的印刷工艺和页面节奏一起考虑。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "给品牌做一本随身携带的介绍画册，场景是递给客户翻阅。12 页、A5 大小，骑马钉装订控制成本。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "版式按「节奏呼吸」排布：文字页和图片页交替，每两个跨页出现一次橙色色块作为视觉锚点。页边距统一网格，翻页时视线落点稳定。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "成品跨页实拍。骑马钉对页数有要求（4 的倍数），定稿时把多余的 2 页合并掉了。",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #3d241c 0%, #c25e3a 100%)",
              label: "内页跨页占位 · 待替换",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "客户翻阅反馈不错。反思：画册设计和单页海报最大的区别是「翻页节奏」，先定 12 页的信息分布图，再设计每一页，效率高很多。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Brand Booklet",
      summary:
        "A 12-page brand booklet: saddle-stitched with spread-based layouts, designed with both printing constraints and page rhythm in mind.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A pocket-size brand booklet to hand to clients: 12 pages, A5, saddle stitch to keep cost down.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "Layouts alternate between text and image pages, with a terracotta block appearing every two spreads as a visual anchor. A single grid keeps the eye's landing point stable while flipping.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "Final spread shots. Saddle stitch requires multiples of 4 pages, so two extra pages were merged before finalizing.",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #3d241c 0%, #c25e3a 100%)",
              label: "Inner spread placeholder",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "Client feedback was positive. Reflection: what separates booklets from single posters is pacing — mapping all 12 pages before designing any single one saved a lot of time.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-packaging",
    category: "packaging",
    date: "2026-10-18",
    year: "2026",
    featured: false,
    cover: { image: "work-packaging.jpg" },
    tags: { zh: ["包装", "刀版"], en: ["Packaging", "Dieline"] },
    meta: {
      client: { zh: "企业定制 · 已安排印刷", en: "Corporate · Printed" },
      role: { zh: "包装设计 / 刀版绘制", en: "Packaging / Dieline" },
    },
    zh: {
      title: "ELARA 产品包装盒",
      summary:
        "一个简约风格的产品包装盒：从刀版图到模切成型一条线完成，包装同时是品牌视觉的展示面。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "为小体积产品设计外包装盒。需求是「拿在手里不像快递盒」，成本控制在普通瓦楞之上、精装盒之下。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "盒型选最常见的天地盖，把设计力气花在印刷面上：Logo + 图形标居中，大面积留白靠纸张的米色撑质感。刀版图自己绘制，交给印刷厂直接模切。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "成品盒实拍。模切误差比预想大 1mm 左右，Logo 因此整体往里收了 2mm。",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #6b4a3a 0%, #2a1d16 100%)",
              label: "刀版图占位 · 待替换",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "包装已随产品一起交付。反思：包装是「设计要给印刷误差让路」最典型的品类，关键元素离折线和切口至少留 3mm，这条经验直接写进了我的印刷检查清单。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Product Packaging Box",
      summary:
        "A minimalist product box: from dieline to die-cut forming in one pipeline, where the packaging itself becomes a brand surface.",
      sections: [
        {
          heading: "Background",
          paras: [
            "Outer packaging for a small product. The brief: it shouldn't feel like a shipping box, with cost between corrugated stock and a rigid box.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "A common lid-and-base structure, with the effort spent on the printed surface: centered logo and symbol, generous whitespace carried by the cream stock. I drew the dieline myself for direct die-cutting.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "Final box shots. Die-cut tolerance was about 1mm larger than expected, so the logo was pulled in 2mm overall.",
          ],
          gallery: [
            {
              gradient: "linear-gradient(135deg, #6b4a3a 0%, #2a1d16 100%)",
              label: "Dieline placeholder",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "Delivered together with the product. Reflection: packaging is the classic category where design yields to print tolerance — keep key elements at least 3mm from folds and cuts. Now part of my print checklist.",
          ],
        },
      ],
    },
  },
];
