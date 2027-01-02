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
    date: "2027-01-02",
    year: "2027",
    featured: false,
    cover: { image: "work-logo-2027.jpg" },
    tags: { zh: ["Logo", "字体设计"], en: ["Logo", "Lettering"] },
    meta: {
      client: { zh: "个人项目", en: "Personal Project" },
      role: { zh: "独立设计", en: "Independent Design" },
    },
    zh: {
      title: "ELARA 标志设计规范",
      summary:
        "品牌标志的标准设计图稿：网格构成、字标比例、安全留白与四种应用变体，一张图讲清标志的使用规则。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "给品牌标志补一张正规的设计图稿：名片、海报、包装上反复出现的星球标志和 ELARA 字标，需要一份构成依据，方便后续印刷和延展时有据可依。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "整张图稿以「x 为标志组合的基本计量单位」：左侧是标准组合的完整网格图；右侧六项分解——网格制图、构成与比例（核心 1x）、字标与字距、组合尺寸（4X 高）、标准色（暖米白 / 深棕）与深色应用，把标志的每个使用参数都定死。",
            "标准色直接给出暖米白与深棕两块的配比，深色应用面板展示标志在深棕底上的反白效果——从纸面到深色色带的所有场景一次覆盖。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "图稿成品如图：左侧标准组合网格大图，右侧六格规范分解。灰棕细线网格既是标尺，也呼应印刷制图的气质。",
          ],
          gallery: [
            {
              image: "work-logo-2027.jpg",
              label: "标志设计图稿 · 标准组合 / 网格制图 / 构成比例 / 标准色",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "有了这张规范图，名片色块里的标志、海报页脚的字标都能按同一比例复现，打样来回对色的时间明显变短。反思：标志规范不是给外人看的装饰，而是给自己省时间的工具——越早画越好。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Logo Design Sheet",
      summary:
        "The standard design sheet for the brand mark: grid construction, wordmark proportions, clear space and four application variants — all usage rules on one sheet.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A proper design sheet for the brand mark: the planet symbol and ELARA wordmark appear on cards, posters and packaging, and needed a documented construction to guide printing and future extensions.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "The sheet uses 'x' as the basic unit of the lockup: the left panel shows the standard lockup on its full construction grid, and six breakdown panels on the right pin down every usage parameter — grid drawing, construction and proportion (1x core), wordmark and letter spacing, lockup dimensions (4X tall), standard colors (warm cream / deep brown), and dark-background application.",
            "The color panel fixes the warm-cream and deep-brown pair, while the dark application panel shows the reversed mark on brown — covering every context from paper to dark bands in one sheet.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "The finished sheet: a large standard-lockup grid on the left, six specification panels on the right. The taupe hairline grid doubles as a ruler and echoes the drafting character of print design.",
          ],
          gallery: [
            {
              image: "work-logo-2027.jpg",
              label: "Logo design sheet · Standard lockup / Grid / Proportion / Colors",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "With this sheet, the mark inside the card color block and the wordmark on poster footers reproduce at the same proportions, noticeably shortening proofing rounds. Reflection: a logo sheet isn't decoration for outsiders — it's a tool that saves yourself time; the earlier you draw it, the better.",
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
    date: "2027-01-02",
    year: "2027",
    featured: true,
    cover: { image: "work-poster-2027.jpg" },
    tags: { zh: ["海报", "品牌宣传"], en: ["Poster", "Brand Promotion"] },
    meta: {
      client: { zh: "个人项目 · 已安排印刷", en: "Personal · Printed" },
      role: { zh: "设计 + 印刷", en: "Design + Printing" },
    },
    zh: {
      title: "ELARA 主题海报",
      summary:
        "一张 420×570mm 大幅面品牌海报：米白底信息分区 + 灰棕收底，服务、作品与流程一图讲完。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "大幅面海报是工作室对外展示的门面：要在一张 420×570mm 的纸上同时讲清楚「我是谁、做什么、怎么合作」，挂在墙面三米外也要能一眼抓住。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "整张海报按三段阅读节奏排布：顶部品牌区 + 主标题「让品牌被看见，被记住」；中部「设计服务」四宫格与「精选作品」三张实景图，右侧竖排「设计让生活多一点可能」做纵向引导；底部灰棕色带收住整页——「好设计，让平凡的日子也闪闪发光」 + 01/02/03 合作流程 + 联系方式，一图讲完一个工作室。",
            "大幅面与单页的关键差别是观看距离：主标题与区块标题按「三米可读」定字号，细节文字保证一米内清晰，信息层级比单页拉得更开。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "420×570mm 成品设计如图。米白纸色区域与灰棕色带的衔接对齐三栏网格，跨色文字在打样时逐一对色，避免两色区视觉深浅不一致。",
          ],
          gallery: [
            {
              image: "work-poster-2027.jpg",
              label: "成品设计 · 420×570mm",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "大幅面印刷要重新校色——同一套米白在 A3 打样和 420mm 满幅输出上的观感不同，量产前必须按实际幅面打一次样。反思：海报的留白和单页不一样，大幅面远看靠色块与对比，近看靠细节，两层都要照顾到。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Brand Poster",
      summary:
        "A 420×570mm large-format brand poster: structured off-white panels closed by a taupe band — services, works and process in one sheet.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A large-format poster is the studio's public face: who we are, what we do, and how to work with us — all on one 420×570mm sheet, readable from three meters away on a wall.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "The poster reads in three movements: a brand header with the headline 'Get seen, get remembered'; a middle section with a four-tile service grid and three selected-work photos, with a vertical accent line guiding the eye; and a taupe footer band closing the page — 'Good design makes ordinary days shine', a 01/02/03 process and contact block.",
            "Large format differs from a flyer mainly in viewing distance: headline and section titles are sized for three-meter reading, detail copy stays clear within one meter, and the hierarchy is stretched wider than on a flyer.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "The 420×570mm piece as produced. The off-white panels and taupe band align to a three-column grid; type crossing the color boundary was color-matched at proofing to keep both zones visually even.",
          ],
          gallery: [
            {
              image: "work-poster-2027.jpg",
              label: "Final design · 420×570mm",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "Large-format printing needs its own color pass — the same off-white looks different between an A3 proof and a full-width 420mm output, so proof at the real size before the run. Reflection: whitespace works differently at scale — color blocks and contrast carry the poster from afar, details reward the close look; both layers matter.",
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
    date: "2027-01-02",
    year: "2027",
    featured: false,
    cover: { image: "work-booklet-2027.jpg" },
    tags: { zh: ["画册", "胶装"], en: ["Booklet", "Perfect Bound"] },
    meta: {
      client: { zh: "品牌宣传", en: "Brand Promotion" },
      role: { zh: "版式设计 / 印刷统筹", en: "Layout / Print Coordination" },
    },
    zh: {
      title: "ELARA 品牌画册",
      summary:
        "胶装品牌画册：封面讲清「谁、做什么、怎么合作」，内页延续同一版式语言，一册拿在手里就能认识这个品牌。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "一本能递到客户手里的品牌画册：封面要在三秒内讲清楚品牌定位，翻开后内页再用统一的版式语言把服务、作品和流程展开。相比传单和海报，画册的优势是可以慢慢翻、反复看。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "封面延续海报的三段式：顶部星球标志与 ELARA 字标、主标题「让品牌被看见，被记住」+「设计让生活多一点可能」竖排引导，中部「设计服务」四宫格（品牌视觉 / 印刷品 / 数字设计 / 定制方案），底部深棕色带收住——好设计标语 + 01/02/03 合作流程。",
            "内页与封面共用同一网格与配色：跨页大标题 + 图片区 + 页脚信息条，翻页时节奏稳定。装订选胶装而非骑马钉，书脊更平整、页数上限也更宽，适合后续内容扩充。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "成品实拍如图：封面立姿展示完整版式，内页跨页延续封面语言——「让品牌成为更好的自己」大标题、精选作品图片区与页脚流程条，前后翻看视觉一致。",
          ],
          gallery: [
            {
              image: "work-booklet-2027.jpg",
              label: "成品实拍 · 胶装画册封面与内页跨页",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "画册拿在手里的分量感明显比传单强，适合正式商务场合。反思：胶装画册内页要留足跨页图片出血，装订边吃掉约 3mm，不提前算进去图片会被压到书脊里。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Brand Booklet",
      summary:
        "A perfect-bound brand booklet: the cover answers who/what/how in one glance, and the inner pages carry the same layout language — a brand you can get to know by flipping through.",
      sections: [
        {
          heading: "Background",
          paras: [
            "A brand booklet to hand to clients: the cover must position the brand within three seconds, and the inner pages unfold services, works and process in one consistent layout language. Unlike flyers and posters, a booklet invites slow, repeated reading.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "The cover follows the poster's three-part structure: planet mark and ELARA wordmark at top, the headline 'Get seen, get remembered' with a vertical accent line, a four-tile services grid (brand identity / print / digital / custom solutions) in the middle, and a deep-taupe band closing the page — slogan plus a 01/02/03 process.",
            "Inner pages share the cover's grid and palette: spread titles, image zones and footer info bars keep the rhythm stable while flipping. Perfect binding was chosen over saddle stitch for a flatter spine and a higher page ceiling, leaving room for future content.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "The finished piece as shot: the standing cover shows the full layout, and the inner spread continues the cover's language — the 'Become a better you' spread title, selected-work imagery and the footer process bar, visually consistent front to back.",
          ],
          gallery: [
            {
              image: "work-booklet-2027.jpg",
              label: "Final shots · Perfect-bound cover and inner spread",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "The booklet's weight in hand clearly outclasses a flyer for formal business settings. Reflection: inner spreads need generous bleed for images — perfect binding eats about 3mm at the spine, and without planning for it, artwork gets swallowed into the gutter.",
          ],
        },
      ],
    },
  },
  {
    id: "elara-packaging",
    category: "packaging",
    date: "2027-01-02",
    year: "2027",
    featured: false,
    cover: { image: "work-packaging-2027.jpg" },
    tags: { zh: ["包装", "品牌视觉"], en: ["Packaging", "Brand Identity"] },
    meta: {
      client: { zh: "品牌包装方案", en: "Brand Packaging Suite" },
      role: { zh: "包装设计 / 印刷统筹", en: "Packaging / Print Coordination" },
    },
    zh: {
      title: "ELARA 包装方案",
      summary:
        "一套三件的包装系统：包装盒、包装袋、手提袋，米白纸色配深棕标志，让包装本身成为品牌的移动展示面。",
      sections: [
        {
          heading: "项目背景",
          paras: [
            "产品交付是品牌接触客户的最后一环：需要一个能装产品、能提走、还能在路上一路替品牌说话的包装组合。方案定为包装盒、包装袋、手提袋三件套。",
          ],
        },
        {
          heading: "设计思路",
          paras: [
            "三件共用一个视觉公式：暖米白纸色打底 + 深棕星球标志与 ELARA 字标居中 + 页脚一行「设计大于创意，创意大于灵感」。不加任何多余装饰，让纸的白和印的棕自己说话；三种尺寸的构图比例保持一致，摆在一起就是成套的。",
            "盒型与袋型按用途分工：包装盒负责保护产品，包装袋负责轻量交付，手提袋配棉绳提手负责「拿得出手」。",
          ],
        },
        {
          heading: "视觉呈现",
          paras: [
            "三件成品实拍如图：包装盒、包装袋、手提袋同一标志位、同一色系，光线下的纸面质感即品牌的质感。",
          ],
          gallery: [
            {
              image: "work-packaging-2027.jpg",
              label: "成品实拍 · 包装盒 / 包装袋 / 手提袋",
            },
          ],
        },
        {
          heading: "结果与反思",
          paras: [
            "包装交付后反馈最直接——客户会先拍包装再拆产品。反思：手提袋的提手承重要实测，绳式提手打孔位离袋口至少 15mm 才不容易撕裂；这条已加入包装打样检查清单。",
          ],
        },
      ],
    },
    en: {
      title: "ELARA Packaging Suite",
      summary:
        "A three-piece packaging system — product box, bag and gift bag — in cream stock with a deep-brown mark, turning packaging itself into a moving brand surface.",
      sections: [
        {
          heading: "Background",
          paras: [
            "Delivery is the brand's last touchpoint: the client needed packaging that protects the product, carries it away, and speaks for the brand the whole way. The answer: a box, a bag and a gift bag.",
          ],
        },
        {
          heading: "Design Thinking",
          paras: [
            "All three pieces share one visual formula: warm cream stock, a centered deep-brown planet mark and ELARA wordmark, and a one-line footer — 'Design over creativity, creativity over inspiration'. No extra decoration; the paper's white and the printed brown do the talking, and the consistent composition across three sizes makes them read as a set.",
            "Forms follow function: the box protects, the bag handles lightweight delivery, and the rope-handled gift bag is the one meant to be carried in public.",
          ],
        },
        {
          heading: "Final Visuals",
          paras: [
            "The three finished pieces as shot: box, bag and gift bag share the same mark position and palette — the paper's texture under light is the brand's texture.",
          ],
          gallery: [
            {
              image: "work-packaging-2027.jpg",
              label: "Final shots · Product box / Bag / Gift bag",
            },
          ],
        },
        {
          heading: "Outcome & Reflection",
          paras: [
            "The most immediate feedback after delivery — clients photograph the packaging before opening the product. Reflection: load-test the handles; rope handles need punch holes at least 15mm below the bag rim to resist tearing. Now part of my packaging proofing checklist.",
          ],
        },
      ],
    },
  },
];
