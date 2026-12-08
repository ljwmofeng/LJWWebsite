/* 试看版（index-vision.html 专用）：与 main.js 相同，只改了首屏中文标题 hero.l1/l2/l3 */
/* =========================================================
   LIAO JIAWEI — Portfolio · main.js
   Shared interactions for both themes.
   ✎ Edit PROJECTS and ZH below to replace placeholder content.
   ========================================================= */
(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement;
const THEME = root.dataset.theme;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isDesktop = () => innerWidth > 820;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* Shared state read by the WebGL hero module */
const HERO = window.HERO = { mx: 0, my: 0, hold: 0, blast: 0, scroll: 0, ready: false, intro: 0 };

/* ---------------------------------------------------------
   ✎ PROJECTS — replace with your real work
   cover/video live in assets/img and assets/video
--------------------------------------------------------- */
const PROJECTS = [
  { id:'staihex', focus:'50% 60%', filters:['ai','web','b2b'], name:{en:'Staihex AI Compute', zh:'星亢智算'}, year:'2024 — 2026',
    cat:{en:'AI Compute Platform · PC / Web / Admin', zh:'AI 算力平台 · PC / Web / 后台'},
    tags:['AI Platform','B-end','Design System'],
    role:{en:'UI/UX Designer (sole designer)', zh:'UI/UX 设计师（独立负责）'}, client:{en:'Xingyun Shuzhi · CAS Xingyun', zh:'星云数智（中科星云旗下）'}, platform:{en:'PC client · Web · Admin console', zh:'PC 客户端 · Web · 运营后台'},
    desc:{en:'A distributed AI compute platform that pools idle GPU/CPU power into one network. I designed it end to end on my own — the PC client for compute suppliers, the web platform and developer center, and the operations console — from research and design system to every screen.',
          zh:'星亢智算是中科星云旗下的分布式 AI 算力平台，把闲置的 GPU/CPU 算力汇聚成一张网络。我独立完成了整套设计：面向算力供给方的 PC 客户端、Web 平台与开发者中心、运营管理后台——从用户研究、设计规范到全部页面。'},
    results:[['3',{en:'Platforms designed from 0 to 1',zh:'端核心业务从 0 到 1'}],['1,000+',{en:'Compute nodes monitored & operated',zh:'算力节点的监控与运营支撑'}],['1',{en:'Unified visual & component spec',zh:'套统一视觉及组件规范'}]],
    // boards = the finished portfolio pages, shown as they are (assets/img/boards/staihex-<board>-<tile>.webp)
    layout:[
      {t:'board', tiles:[['staihex-1-1.webp', 1800], ['staihex-1-2.webp', 660]]},
      {t:'board', tiles:[['staihex-2-1.webp', 1800], ['staihex-2-2.webp', 885]]},
      {t:'board', tiles:[['staihex-3-1.webp', 1800], ['staihex-3-2.webp', 1800], ['staihex-3-3.webp', 1584]]},
      {t:'board', tiles:[['staihex-4-1.webp', 1800], ['staihex-4-2.webp', 1800], ['staihex-4-3.webp', 1800], ['staihex-4-4.webp', 1800], ['staihex-4-5.webp', 1800], ['staihex-4-6.webp', 1240]]},
      {t:'board', tiles:[['staihex-5-1.webp', 1800], ['staihex-5-2.webp', 1800], ['staihex-5-3.webp', 1800], ['staihex-5-4.webp', 1800], ['staihex-5-5.webp', 96]]},
      {t:'board', tiles:[['staihex-6-1.webp', 1800], ['staihex-6-2.webp', 1800], ['staihex-6-3.webp', 1800], ['staihex-6-4.webp', 1800], ['staihex-6-5.webp', 96]]},
      {t:'board', tiles:[['staihex-7-1.webp', 1800], ['staihex-7-2.webp', 1800], ['staihex-7-3.webp', 1800], ['staihex-7-4.webp', 1721]]}
    ] },
  { id:'cofco-mini', focus:'0% 0%', filters:['mobile'], name:{en:'COFCO Smart Mini Program', zh:'中粮智尚 · 小程序'}, year:{en:'—', zh:'—'},
    cat:{en:'Smart Retail · WeChat Mini Program', zh:'智能零售 · 微信小程序'},
    tags:['Mini Program','Redesign','Design System'],
    role:{en:'UI Designer (sole designer)', zh:'UI 设计师（独立负责）'}, client:{en:'COFCO Zhishang', zh:'中粮智尚'}, platform:{en:'WeChat mini program', zh:'微信小程序'},
    desc:{en:'The user-facing mini program for COFCO Zhishang’s smart retail devices — vending cabinets, self-service laundry and smart coffee machines — across 400+ cities and 200,000 retail points, with over ¥1 billion in transactions. The old interface looked dated and its flows were long; I led the redesign on my own, from user feedback and competitor analysis to a new design system, the home page, cabinet shopping, nearby devices, the personal centre and the laundry flow.',
          zh:'中粮智尚小程序是中粮智尚智能零售设备的用户端，服务于智能货柜、自助洗衣机与智能咖啡机，业务覆盖全国 400 多个城市、20 万个终端售点，累计交易额突破 10 亿元。原有界面视觉陈旧、操作路径偏长，我独立负责本次改版：从用户反馈与竞品分析出发，重建设计规范，优化首页、智能货柜选购、附近设备、个人中心与洗衣机全流程。'},
    results:[['400+',{en:'Cities covered',zh:'个城市业务覆盖'}],['200,000',{en:'Retail points reached',zh:'个终端售点'}],['¥1bn+',{en:'Cumulative transactions',zh:'累计交易额（元）'}]],
    layout:[
      {t:'board', tiles:[['cofco-mini-1-1.webp', 1800], ['cofco-mini-1-2.webp', 1155]]},
      {t:'board', tiles:[['cofco-mini-2-1.webp', 1800], ['cofco-mini-2-2.webp', 1395]]},
      {t:'board', tiles:[['cofco-mini-3-1.webp', 1800], ['cofco-mini-3-2.webp', 1800], ['cofco-mini-3-3.webp', 1800], ['cofco-mini-3-4.webp', 650]]},
      {t:'board', tiles:[['cofco-mini-4-1.webp', 1800], ['cofco-mini-4-2.webp', 1800], ['cofco-mini-4-3.webp', 1800], ['cofco-mini-4-4.webp', 1800]]}
    ] },
  { id:'cofco-coffee', focus:'50% 0%', filters:['screen','b2b'], name:{en:'COFCO Smart Coffee Machine', zh:'中粮智尚 · 咖啡机'}, year:{en:'—', zh:'—'},
    cat:{en:'Smart Terminal · Coffee Machine / Admin', zh:'智能终端 · 咖啡机 / 后台'},
    tags:['Smart Terminal','Ordering','Admin'],
    role:{en:'UI Designer (sole designer)', zh:'UI 设计师（独立负责）'}, client:{en:'COFCO Zhishang', zh:'中粮智尚'}, platform:{en:'Smart terminal interface', zh:'智能终端界面'},
    desc:{en:'As its business grew, COFCO Zhishang launched smart coffee machines. To fit offline use and data management, I built the machine’s complete interface system on my own — ordering on the terminal, preparation status, payment synced with the mini program, and the back-office console that manages it.',
          zh:'随着业务版图持续拓展，中粮智尚启动智能咖啡机业务。为适配线下设备使用、数据管控等多元场景，我独立搭建并设计了整套咖啡机界面体系：终端点单、饮品制作状态、与小程序同步的支付，以及配套的后台管理。'},
    layout:[
      {t:'board', tiles:[['cofco-coffee-1-1.webp', 1800], ['cofco-coffee-1-2.webp', 1800], ['cofco-coffee-1-3.webp', 1800], ['cofco-coffee-1-4.webp', 61]]},
      {t:'board', tiles:[['cofco-coffee-2-1.webp', 1800], ['cofco-coffee-2-2.webp', 1800], ['cofco-coffee-2-3.webp', 1800], ['cofco-coffee-2-4.webp', 600]]}
    ] },
  { id:'whaleshark', focus:'0% 40%', filters:['mobile','fintech'], name:{en:'Whale Shark Accounting', zh:'鲸鲨记账'}, year:'2026',
    cat:{en:'Personal Finance · App', zh:'生活记账 · App'},
    tags:['App','Finance','Illustration'],
    role:{en:'UI Designer (sole designer)', zh:'UI 设计师（独立负责）'}, client:{en:'Whale Shark Accounting', zh:'鲸鲨记账'}, platform:{en:'App', zh:'App'},
    desc:{en:'A multi-purpose bookkeeping app for daily life, travel, small business, home renovation and gift money. Simple to use and clean to look at: income and spending sit on a calendar, with trend charts that help people manage personal and family finances.',
          zh:'鲸鲨记账是一款多功能生活记账工具，支持日常、旅行、生意、装修、人情等多场景记账。操作简易、界面清爽，以日历展示收支流水，搭配消费趋势图表，帮助用户高效管理个人与家庭财务。'},
    layout:[
      {t:'board', tiles:[['whaleshark-1-1.webp', 1800], ['whaleshark-1-2.webp', 1800], ['whaleshark-1-3.webp', 1800], ['whaleshark-1-4.webp', 277]]},
      {t:'board', tiles:[['whaleshark-2-1.webp', 1800], ['whaleshark-2-2.webp', 1800], ['whaleshark-2-3.webp', 1800], ['whaleshark-2-4.webp', 1280]]}
    ] },
  { id:'jinzhongshan', focus:'0% 30%', filters:['screen','b2b'], name:{en:'Jinzhongshan Nature Reserve', zh:'金钟山自然保护区'}, year:'2026',
    cat:{en:'Smart Reserve Platform · Big Screen / Admin', zh:'智慧保护区平台 · 数字大屏 / 管理后台'},
    tags:['Data Viz','Big Screen','Admin'],
    role:{en:'UI/UX Designer (sole designer)', zh:'UI / 交互设计师（独立负责）'}, client:{en:'Changxiang Siwei', zh:'畅享思维'}, platform:{en:'Big-screen system · Admin console', zh:'数字大屏 · 管理后台'},
    desc:{en:'The Jinzhongshan National Nature Reserve in Guangxi needed a digital system to present and manage the reserve — bringing its baseline data, wildlife monitoring, environmental monitoring and public outreach onto one big screen, with an admin console for the staff who maintain the data and devices. I designed the UI and interaction of the whole system on my own.',
          zh:'广西金钟山黑颈长尾雉国家级自然保护区需要一套数字化的展示与管理系统：把保护区的本底数据、野生动物监测、生态环境监测和科普宣教集中到一块大屏上，同时为管理人员提供维护数据与设备的后台。我独立负责整套系统的 UI 与交互设计。'},
    results:[['6',{en:'Subsystems under one portal',zh:'个子系统，统一入口'}],['30+',{en:'Big-screen views & interaction states',zh:'张大屏界面与交互状态'}],['15',{en:'Admin console pages',zh:'个管理后台页面'}]],
    layout:[
      {t:'chapter', n:'Big screen', title:{en:'One screen for the whole reserve', zh:'一块屏，看见整个保护区'}, body:{en:'The portal opens six subsystems over an aerial view of the reserve’s karst landscape; every view shares one map, one dark-green visual language and one set of panels.', zh:'门户页在保护区的喀斯特航拍实景上展开六个子系统入口；进入后的每个页面共用同一张地图、同一套深绿色视觉语言与面板组件。'}},
      {t:'full', src:'jzs-portal.webp'},
      {t:'features', label:{en:'Key features', zh:'核心功能'}, items:[
        [{en:'Baseline data', zh:'保护区本底数据'}, {en:'Area, zoning, fauna and flora, and flagship species on one map — tap a patch to read the species card.', zh:'面积、功能分区、动植物物种与旗舰物种集中在一张地图上，点击图斑查看物种图文详情。'}],
        [{en:'Wildlife monitoring', zh:'野生动物监测'}, {en:'Infrared cameras, PTZ cameras and acoustic recorders with live status, a species heat map and occurrence ranking.', zh:'红外相机、云台摄像机与声纹设备的分布和在线状态，物种出现热力图与出现率排行。'}],
        [{en:'AI species recognition', zh:'AI 物种识别'}, {en:'Images and audio are matched to species with confidence scores; live view with PTZ control, snapshot and recording.', zh:'图像与音频自动识别物种并标注置信度；实时画面支持云台控制、抓拍与录像。'}],
        [{en:'Environmental monitoring', zh:'生态环境监测'}, {en:'Soil, air and weather readings with trends, and alerts when a value goes out of range.', zh:'土壤、空气、气象因子的实时数据与趋势，数值异常时自动告警。'}],
        [{en:'Biodiversity analysis', zh:'生物多样性分析'}, {en:'Diversity indices, relative abundance (RAI) and daily activity patterns of species.', zh:'物种多样性指数、相对多度（RAI）与物种活动节律等分析视图。'}],
        [{en:'Public outreach', zh:'科普宣教'}, {en:'Events, laws and regulations, and a species photo wall that shows the reserve’s work to visitors.', zh:'宣教活动、法律法规与物种照片墙，向公众展示保护成果。'}]]},
      {t:'text', label:{en:'Wildlife monitoring', zh:'野生动物监测'}, body:{en:'A heat map shows where species appear, alongside every device and its online status. The visual and acoustic systems each collect recognition records from infrared cameras and sound recorders, ranked by occurrence; staff can open any record to check the image or audio and the confidence of the match.', zh:'地图上同时呈现物种出现热力与设备分布、在线状态。视觉与听觉两套检测系统分别汇总红外相机与声纹设备的识别记录，并按出现率排行；管理人员可以打开任意一条记录，查看原始图像或音频以及识别的置信度。'}},
      {t:'full', src:'jzs-iso.webp'},
      {t:'pair', srcs:['jzs-vis-h.webp','jzs-aud.webp']},
      {t:'pair', srcs:['jzs-ir.webp','jzs-audrec.webp']},
      {t:'text', label:{en:'Baseline data', zh:'保护区本底数据'}, body:{en:'The reserve’s area, zoning and fauna and flora sit on one map. Tapping a patch opens a species card with photos, text or video, so visitors and staff can see what lives where without leaving the map.', zh:'保护区的面积、功能分区与动植物资源集中在一张地图上。点击任意图斑，会弹出图文或视频形式的物种卡片，访客与管理人员不必离开地图，就能了解每个区域分布着哪些物种。'}},
      {t:'full', src:'jzs-base.webp'},
      {t:'pair', srcs:['jzs-base-pop.webp','jzs-base-vid.webp']},
      {t:'text', label:{en:'Environmental monitoring', zh:'生态环境监测'}, body:{en:'Soil, air and weather stations report in real time, with trend charts for each reading. When a value goes out of range it is raised as an alert on the map, and one click opens the device detail with its location, status and recent data.', zh:'土壤、空气与气象监测站实时上报数据，每一项指标都有趋势图。数值超出正常范围时，地图上会出现告警提示，点击即可打开设备详情，查看位置、运行状态与最近的数据。'}},
      {t:'full', src:'jzs-eco.webp'},
      {t:'pair', srcs:['jzs-eco-alert.webp','jzs-eco-pop.webp']},
      {t:'text', label:{en:'Biodiversity & outreach', zh:'生物多样性与科普宣教'}, body:{en:'For researchers: diversity indices, relative abundance (RAI), occurrence rates and daily activity patterns, filtered by period, plus species search. For the public: a species photo wall, outreach events and the laws and regulations that protect the reserve.', zh:'面向科研人员：可按周期筛选的物种多样性指数、相对多度（RAI）、出现率与活动节律，以及物种检索。面向公众：物种照片墙、宣教活动与保护区相关的法律法规，让访客了解保护工作。'}},
      {t:'full', src:'jzs-bio.webp'},
      {t:'full', src:'jzs-photo.webp'},
      {t:'pair', srcs:['jzs-bio1.webp','jzs-event.webp']},
      {t:'full', src:'jzs-wall.webp'},
      {t:'chapter', n:'Admin', title:{en:'The console behind the screen', zh:'大屏背后的管理后台'}, body:{en:'Device registers, review of captured data (including marking invalid records), documents, outreach publishing and statistics — in the same green brand, on a light, information-dense layout.', zh:'设备台账、采集数据审核（可标记无效数据）、电子资料、宣教内容发布与统计分析——延续大屏的绿色品牌，采用浅色、高信息密度的布局。'}},
      {t:'full', src:'jzs-adm-stack.webp'},
      {t:'pair', srcs:['jzs-adm-home.webp','jzs-adm-stat.webp']},
      {t:'pair', srcs:['jzs-adm-list.webp','jzs-adm-doc.webp']},
      {t:'pair', srcs:['jzs-adm-cam.webp','jzs-adm-voice.webp']}
    ] },
  { id:'yixi', focus:'0% 30%', filters:['mobile'], name:{en:'Yixi Sports', zh:'一席体育'}, year:'2026',
    cat:{en:'Sports Data & Insights · App', zh:'体育赛事资讯 · App'},
    tags:['App','Sports','Content'],
    role:{en:'UI/UX Designer (sole designer)', zh:'UI/UX 设计师（独立负责）'}, client:{en:'Yixi Sports', zh:'一席体育'}, platform:{en:'App', zh:'App'},
    desc:{en:'A one-stop match-information platform for sports fans, covering more than a thousand mainstream football and basketball fixtures worldwide: live scores, full match details and multi-angle data, plus pre-match analysis and picks from experienced experts that users unlock with coins.',
          zh:'一席体育是专为体育爱好者打造的一站式赛事资讯服务平台，覆盖全球千余场主流足球、篮球赛事，提供实时比分、完整赛事详情与多维度数据分析，并汇聚资深专家输出赛前深度解读与参考方案，用户可用金币兑换解锁专属内容。'},
    layout:[
      {t:'natural', src:'assets/img/boards/yixi-1-1.webp'},
      {t:'features', label:{en:'Key features', zh:'核心功能'}, items:[
        [{en:'Match centre', zh:'赛事中心'}, {en:'Football and basketball fixtures by status, live scores and odds at a glance, with filters for leagues and markets.', zh:'足球、篮球赛事按未开赛 / 进行中 / 已完场分类，实时比分与赔率一目了然，支持联赛与玩法筛选。'}],
        [{en:'Expert picks', zh:'专家推荐'}, {en:'Ranked experts with hit rates and streaks; each expert page lists recent results and open picks.', zh:'专家按命中率、连红排行，专家主页展示近期战绩与在售方案。'}],
        [{en:'Pick details & unlock', zh:'方案详情与解锁'}, {en:'Analysis is previewed and unlocked with coins in one sheet, with coupons applied automatically.', zh:'方案解读先预览再解锁，金币支付与优惠券抵扣在同一个底部弹层内完成。'}],
        [{en:'Expert plans', zh:'专家计划'}, {en:'Subscribe to a multi-stage plan and follow each stage’s progress and history.', zh:'订阅专家的多阶段计划，查看每个阶段的进度与历史战绩。'}],
        [{en:'Coins & coupons', zh:'金币与优惠券'}, {en:'Top up coins, track spending and manage discount, plan and points coupons.', zh:'金币充值、消费记录，以及解读券、计划券、积分券等优惠券管理。'}],
        [{en:'Profile & messages', zh:'我的与消息'}, {en:'One-tap sign-in, followed experts, purchased content and a unified message centre.', zh:'本机号码一键登录、我的关注与已购内容，统一的消息中心。'}]]},
      {t:'text', label:{en:'Home & matches', zh:'首页与赛事'}, body:{en:'Featured fixtures and hot experts lead the home page; football and basketball each keep their own markets, the match page gathers expert picks, and the match list sorts every fixture by status.', zh:'首页以焦点赛事与热门专家为核心，足球、篮球分别承载各自的玩法；赛事详情页汇集专家推荐，赛事列表按状态整理全部比赛。'}},
      {t:'full', src:'yx-home.webp'},
      {t:'text', label:{en:'Experts & picks', zh:'专家与方案'}, body:{en:'From the expert ranking to a single pick: hit rates build trust, and the unlock sheet keeps paying to one step.', zh:'从专家排行到单个方案：用命中率建立信任，解锁弹层把付费收敛为一步。'}},
      {t:'pair', srcs:['yx-expert.webp','yx-tip.webp']},
      {t:'full', src:'yx-plan.webp'},
      {t:'text', label:{en:'Profile & account', zh:'我的与账户'}, body:{en:'Coins, top-ups and messages live in one personal centre; sign-in takes a phone number and SMS code, or one tap with the device number.', zh:'金币、充值与消息集中在个人中心；登录支持手机号验证码，也可以本机号码一键登录。'}},
      {t:'full', src:'yx-me.webp'}
    ] },
  { id:'depai', focus:'62% 50%', filters:['ai','web'], name:{en:'Depai', zh:'Depai'}, year:'2024',
    cat:{en:'Web3 · Decentralized AI Inference Network · Website & Dashboard', zh:'Web3 · 去中心化 AI 推理网络 · 官网与控制台'},
    tags:['Web3','DePIN','Dashboard'],
    role:{en:'UI Designer', zh:'UI 设计师'}, client:{en:'Depai (international project)', zh:'Depai（海外项目）'}, platform:{en:'Website · Web app', zh:'Web 网站'},
    desc:{en:'Depai is a Web3 project that builds a decentralized AI inference network on DePIN. People around the world contribute idle GPUs as “workers” and earn points for the AI tasks they complete; users earn points too by asking questions through Depai’s Llama and Gemma services (“Ask to Earn”); developers get OpenAI-compatible APIs. I designed the UI of the website, the worker dashboard, the task centre, Ask to Earn and the account pages.',
          zh:'Depai 是一个 Web3 项目：基于 DePIN 搭建去中心化的 AI 推理网络。全球用户可以把闲置显卡作为「Worker」接入网络，完成 AI 推理任务获得积分；普通用户通过 Depai 提供的 Llama、Gemma 模型提问，也能获得积分（Ask to Earn）；开发者则可以调用兼容 OpenAI 的 API。我负责官网、Worker 控制台、任务中心、Ask to Earn 对话与账户相关页面的 UI 设计。'},
    layout:[
      {t:'chapter', n:'Website', title:{en:'Decentralized AI inference', zh:'去中心化 AI 推理网络'}, body:{en:'The website introduces Depai section by section: what it offers users, developers and enterprises, the decentralized network behind it, its key features, network metrics and the roadmap. Deep black throughout, with a single electric blue for emphasis.', zh:'官网按章节介绍 Depai：面向用户、开发者与企业分别提供什么，背后的去中心化网络如何运作，核心特性、网络数据与路线图。整体以深黑为底，只用一种电光蓝强调重点。'}},
      {t:'full', src:'dp-hero.webp'},
      {t:'full', src:'dp-land.webp'},
      {t:'features', label:{en:'Key features', zh:'核心功能'}, items:[
        [{en:'Worker dashboard', zh:'Worker 控制台'}, {en:'Online workers, daily tasks, TPM and W points at a glance, with the point history as a bar chart.', zh:'在线 Worker、每日任务、TPM 与 W 积分一目了然，积分历史以柱状图呈现。'}],
        [{en:'Worker management', zh:'Worker 管理'}, {en:'Every device as a card with status and version; detail pages show hardware, task logs and settings.', zh:'每台设备一张卡片，显示在线状态与版本；详情页查看硬件信息、任务记录与设置。'}],
        [{en:'Network map', zh:'节点地图'}, {en:'A globe of where workers are online, with the GPU models in each region.', zh:'在地球视图上查看各地在线的 Worker，以及每个区域的显卡型号。'}],
        [{en:'Task centre', zh:'任务中心'}, {en:'Invite rewards, daily check-in, extra Ask-to-Earn rewards and social tasks, each with clear rules and progress.', zh:'邀请奖励、每日签到、Ask to Earn 额外奖励与社交任务，每项都有清楚的规则与进度。'}],
        [{en:'Points & leaderboard', zh:'积分与排行'}, {en:'U and W point balances and activity, daily rankings, and gold boxes that open into rewards.', zh:'U 积分与 W 积分余额及明细、每日排行榜，以及可以开启的奖励宝箱。'}],
        [{en:'Ask to Earn', zh:'Ask to Earn'}, {en:'An AI chat where every answer earns points, with conversation history and search.', zh:'每次提问都能获得积分的 AI 对话，支持历史会话与搜索。'}]]},
      {t:'chapter', n:'Dashboard', title:{en:'Worker console', zh:'Worker 算力控制台'}, body:{en:'Contributors track the network and their own devices here: points, tasks and throughput, with network-wide and personal stats in the same layout.', zh:'算力贡献者在这里查看全网与自己设备的运行情况：积分、任务量与吞吐速度，全网数据和个人数据使用同一套版式，一眼就能对照。'}},
      {t:'full', src:'dp-dash.webp'},
      {t:'text', label:{en:'Workers', zh:'Worker 管理'}, body:{en:'The worker list shows each device’s status, ID and client version; one worker opens into overview, hardware detail, task log and settings, where it can be renamed or archived.', zh:'Worker 列表展示每台设备的在线状态、ID 与客户端版本；进入单个 Worker，可以查看概览、硬件详情、任务记录，并在设置里重命名或归档。'}},
      {t:'full', src:'dp-work.webp'},
      {t:'pair', srcs:['dp-wover.webp','dp-wset.webp']},
      {t:'text', label:{en:'Network map', zh:'节点地图'}, body:{en:'A dark globe marks how many workers are online in each region; selecting a point lists the GPUs behind it.', zh:'深色地球标出各个区域的在线 Worker 数量，点击任意节点即可展开该区域的显卡列表。'}},
      {t:'full', src:'dp-map.webp'},
      {t:'chapter', n:'Earn', title:{en:'Tasks & point system', zh:'任务与积分体系'}, body:{en:'The task centre gathers every way to earn: invite friends, check in daily, ask more questions, follow on X and join Discord. Each task page starts with its rules and ends with progress.', zh:'任务中心汇集所有获取积分的方式：邀请好友、每日签到、多提问、关注 X 与加入 Discord。每个任务页都先讲规则，再展示进度。'}},
      {t:'full', src:'dp-task.webp'},
      {t:'pair', srcs:['dp-extra.webp','dp-follow.webp']},
      {t:'text', label:{en:'Points & leaderboard', zh:'积分与排行'}, body:{en:'The portfolio shows U and W point balances and every change; the leaderboard ranks today’s points, and gold boxes earned along the way open into rewards.', zh:'积分页展示 U 积分、W 积分余额与每一笔变动；排行榜按当日积分排名，过程中获得的宝箱可以直接开启领取奖励。'}},
      {t:'full', src:'dp-points.webp'},
      {t:'pair', srcs:['dp-gold.webp','dp-gold2.webp']},
      {t:'text', label:{en:'Ask to Earn', zh:'Ask to Earn'}, body:{en:'Chat with Depai’s models and earn U points for each answer; past conversations can be searched, renamed or deleted.', zh:'与 Depai 的模型对话，每条回答都会获得 U 积分；历史会话可以搜索、重命名或删除。'}},
      {t:'full', src:'dp-chat.webp'},
      {t:'text', label:{en:'Account & API keys', zh:'账户与 API Key'}, body:{en:'Log-in and sign-up share one compact form; in the profile, users edit their details and create the API keys they use with Depai.', zh:'登录与注册使用同一套简洁表单；个人中心里可以修改资料，并创建调用 Depai 所需的 API Key。'}},
      {t:'pair', srcs:['dp-login.webp','dp-signup.webp']},
      {t:'pair', srcs:['dp-profile.webp','dp-api.webp']},
      {t:'full', src:'dp-wall.webp'}
    ] },
  { id:'beta-ip', focus:'50% 40%', filters:['brand','fintech'], name:{en:'BETA Mascot', zh:'贝塔小贝 · IP 形象'}, year:'2025',
    cat:{en:'Brand Mascot · Beta International Securities', zh:'IP 形象设计 · 贝塔国际证券'},
    tags:['IP Design','Mascot','Brand'],
    role:{en:'Visual Designer (sole designer)', zh:'视觉设计师（独立负责）'}, client:{en:'Beta International Securities', zh:'贝塔国际证券'}, platformLabel:{en:'Discipline', zh:'设计类型'}, platform:{en:'Mascot / IP design', zh:'IP 形象设计'},
    desc:{en:'BETA Xiaobei is the mascot of Beta International Securities — a lively, warm-hearted cartoon lion in a yellow top and red shoes, with a proud flame-red mane and a “B” for Beta on its chest. I designed the character, its turnaround views, a set of WeChat animated stickers and its use across campaign materials.',
          zh:'BETA 小贝是贝塔国际证券的吉祥物：一只充满活力和热情的卡通狮子，穿着黄色上衣和红色鞋子，头上是威风凛凛的火红色鬃发，胸前的「B」代表贝塔。我独立完成形象设计、三视图、微信动态表情包以及运营物料中的延展应用。'},
    layout:[
      {t:'board', tiles:[['beta-ip-1-1.webp', 1800], ['beta-ip-1-2.webp', 1800], ['beta-ip-1-3.webp', 1800], ['beta-ip-1-4.webp', 1232]]}
    ] },
  { id:'aigc', focus:'50% 50%', filters:['ai','brand'], name:{en:'AIGC Works', zh:'AIGC 作品'}, year:'2026',
    cat:{en:'AIGC · Personal exploration', zh:'AIGC · 个人拓展'},
    tags:['AIGC','IP','Illustration'],
    role:{en:'Designer', zh:'设计师'}, client:{en:'Personal work', zh:'个人作品'}, platformLabel:{en:'Platform', zh:'平台'}, platform:{en:'Personal exploration', zh:'个人拓展'},
    desc:{en:'A collection of my recent AIGC work: campaign pages, icon sets, pixel-style scenes, trendy toy and IP characters, illustration, and a series of scenes for one IP character.',
          zh:'近期的 AIGC 作品合集：活动运营页面、图标、像素风场景、潮玩与 IP 角色、插画，以及同一个 IP 形象的系列场景。'},
    layout:[
      {t:'text', label:{en:'About', zh:'关于'}, body:{en:'Recent AIGC explorations, applied to the kinds of work I do every day — campaign visuals, icons, characters and scenes. Each board below groups one direction.', zh:'近期的 AIGC 探索，用在日常会做的几类设计上：活动视觉、图标、角色与场景。下面每一张展示一个方向。'}},
      {t:'natural', src:'assets/img/boards/aigc-01.webp', h:2134},
      {t:'natural', src:'assets/img/boards/aigc-02.webp', h:3185},
      {t:'natural', src:'assets/img/boards/aigc-03.webp', h:3406},
      {t:'natural', src:'assets/img/boards/aigc-04.webp', h:3658},
      {t:'natural', src:'assets/img/boards/aigc-06.webp', h:1350},
      {t:'natural', src:'assets/img/boards/aigc-07.webp', h:1350},
      {t:'natural', src:'assets/img/boards/aigc-08.webp', h:1350},
      {t:'natural', src:'assets/img/boards/aigc-09.webp', h:1350},
      {t:'natural', src:'assets/img/boards/aigc-10.webp', h:1350},
      {t:'natural', src:'assets/img/boards/aigc-11.webp', h:1350}
    ] },
  { id:'alpha', focus:'50% 50%', filters:['mobile','web','fintech'], name:{en:'Alpha Securities', zh:'阿尔法证券'}, year:'2017 — 2022',
    cat:{en:'Fintech · App / PC Trading / Website', zh:'金融证券 · App / PC 交易 / 官网'},
    tags:['Fintech','Trading','Multi-platform'],
    role:{en:'UI Designer', zh:'UI 设计师'}, client:{en:'Alpha International Securities', zh:'阿尔法国际证券'}, platform:{en:'App · PC trading platform · Website', zh:'App · PC 交易平台 · 官网'},
    desc:{en:'A Hong Kong & US stock broker moving from traditional brokerage to internet securities. I redesigned the app, the PC trading platform and the website — quotes, trading, IPO subscription, FX, account opening and asset management — and kept iterating core business and campaigns.',
          zh:'阿尔法国际证券是一家由传统经纪业务向互联网证券服务转型的港美股券商，旗下 App、PC 交易平台及官网覆盖行情资讯、证券交易、开户及资金管理。我负责三端产品的视觉改版与交互优化，并持续参与核心业务及运营活动的设计迭代。'},
    challenge:{en:'Securities products are information-dense: mobile must fit many entry points on a small screen, PC must balance complex data with fast, accurate trading — and money operations demand zero ambiguity.',
          zh:'证券产品信息密集，移动端需兼顾有限屏幕与多业务入口，PC 端需兼顾复杂信息展示与交易操作的便捷、准确；涉及资金操作，对展示与交互准确性要求极高。'},
    solution:{en:'Set information priority per platform to surface key data and actions, and repeatedly checked amounts, trade direction and feedback states with product and engineering to reduce misreads and mis-operations.',
          zh:'根据各端使用场景安排信息优先级，突出关键数据与操作入口；针对金额、交易方向及操作反馈等关键内容，与产品和开发反复核对，降低信息歧义与误操作风险。'},
    results:[['3',{en:'Platforms upgraded in visual & interaction',zh:'端视觉与交互全面升级'}],['↑',{en:'Deposits and IPO participation grew after launch',zh:'上线后入金金额与打新人数增长'}],['★',{en:'Company performance award',zh:'获公司绩效奖励'}]],
    layout:[
      {t:'natural', src:'assets/img/boards/alpha-p03.webp', h:1336},
      {t:'natural', src:'assets/img/boards/alpha-p04.webp', h:1336},
      {t:'natural', src:'assets/img/boards/alpha-p05.webp', h:1336},
      {t:'natural', src:'assets/img/boards/alpha-p06.webp', h:1305},
      {t:'natural', src:'assets/img/boards/alpha-p07.webp', h:1335},
      {t:'natural', src:'assets/img/boards/alpha-p08.webp', h:1344},
      {t:'natural', src:'assets/img/boards/alpha-p09.webp', h:1342},
      {t:'natural', src:'assets/img/boards/alpha-p10.webp', h:1345},
      {t:'natural', src:'assets/img/boards/alpha-p11.webp', h:1349},
      {t:'natural', src:'assets/img/boards/alpha-p12.webp', h:1348},
      {t:'natural', src:'assets/img/boards/alpha-p13.webp', h:1338},
      {t:'natural', src:'assets/img/boards/alpha-p14.webp', h:1336},
      {t:'natural', src:'assets/img/boards/alpha-p15.webp', h:1329},
      {t:'natural', src:'assets/img/boards/alpha-p16.webp', h:1342},
      {t:'natural', src:'assets/img/boards/alpha-p17.webp', h:1338}
    ] },
  { id:'focustree', focus:'50% 40%', filters:['mobile'], name:{en:'Focus Tree', zh:'执行力'}, year:'2023',
    cat:{en:'Executive-Function Training for Kids · Mini Program', zh:'儿童执行力训练 · 微信小程序'},
    tags:['Mini Program','Gamification','Illustration'],
    role:{en:'UI/UX Designer (sole designer)', zh:'UI / 交互设计师（独立负责）'}, client:{en:'Fandou Technology', zh:'凡豆科技'}, platform:{en:'WeChat mini program', zh:'微信小程序'},
    desc:{en:'A mini program that helps parents train their children’s executive function. An assessment shows how a child does on focus, planning, emotional control and more; daily tasks then train those skills. Every finished task makes a little tree grow — skip them, and it starts to yellow and wither. I designed the UI and interaction on my own.',
          zh:'「执行力」是一款帮助家长训练孩子执行力的小程序：先通过测评了解孩子在专注、计划、情绪控制等方面的能力，再用每日任务进行训练。孩子每完成一项任务，小树就长大一点；如果没坚持，小树会泛黄、枯萎。我独立负责小程序的 UI 与交互设计。'},
    results:[['4',{en:'Growth stages of the tree',zh:'个小树成长阶段'}],['3',{en:'Health states: healthy, yellowing, withered',zh:'种健康状态：正常、泛黄、枯萎'}],['2',{en:'Assessments: 4-item and 11-item',zh:'套测评：4 项与 11 项'}]],
    layout:[
      {t:'chapter', n:'Tasks', title:{en:'Daily training, one task at a time', zh:'每日训练，一次只做一件事'}, body:{en:'Today’s tasks are listed with clear states; starting one opens a focus timer, and finishing it ends with a trophy and the time spent.', zh:'「今日训练」列表清楚标出每项任务的状态；开始后进入专注计时页，完成时以奖杯和用时给出反馈。'}},
      {t:'full', src:'zxl-flow.webp'},
      {t:'chapter', n:'Growth', title:{en:'A tree that grows with the child', zh:'一棵和孩子一起长大的树'}, body:{en:'The task world centres on a tree: seedling, sapling, young and mature stages unlock as training adds up, and its roots connect to every task.', zh:'任务世界以一棵树为中心：幼年、少年、青年、成年四个阶段随训练累积逐步解锁，树下的根系连接着每一项任务。'}},
      {t:'full', src:'zxl-growth.webp'},
      {t:'full', src:'zxl-sprites.webp', ratio:'7/3'},
      {t:'chapter', n:'Assessment', title:{en:'Assessment & report', zh:'测评与报告'}, body:{en:'A free 4-item test and an in-depth 11-item test; the report scores each skill on a radar chart and adds advice for parents.', zh:'提供免费的 4 项测评与 11 项深度测评；报告用雷达图展示各项能力得分，并给出家长可执行的成长建议。'}},
      {t:'pair', srcs:['zxl-assess.webp','zxl-report.webp']},
      {t:'chapter', n:'Membership', title:{en:'Profile & membership', zh:'个人中心与会员'}, body:{en:'Child profiles and membership in one place, with campaign pop-ups such as the VIP annual card and holiday red packets.', zh:'个人中心管理孩子档案与会员权益，并配合 VIP 年卡、节日红包等运营弹窗。'}},
      {t:'full', src:'zxl-member.webp'}
    ] },
  { id:'fandou-ai', focus:'50% 50%', filters:['mobile','ai'], name:{en:'Fandou AI Class', zh:'凡豆AI课'}, year:'2024',
    cat:{en:'AI Courses for Teachers & Students · WeChat Mini Program', zh:'AI 课程 · 微信小程序'},
    tags:['Mini Program','Education','AI'],
    role:{en:'UI Designer', zh:'UI 设计师'}, client:{en:'Dongguan Fandou Technology', zh:'东莞凡豆科技'}, platform:{en:'WeChat mini program', zh:'微信小程序'},
    desc:{en:'Fandou AI Class is a WeChat mini program for AI-assisted courses. Students watch lessons and answer picture and choice questions or read along inside the player; teachers build lessons from a shared material square — images, video and audio — pack them into lessons, and create AR content and topics. I designed the UI of the mini program.',
          zh:'凡豆AI课是一款 AI 课程微信小程序：学生观看课程，并在播放器中完成看图选择、选择题与跟读等互动练习；老师可以在素材广场挑选图片、视频、音频等素材，组合成素材包完成备课，还可以创建 AR 内容与专题。我负责小程序的 UI 设计。'},
    layout:[
      {t:'chapter', n:'Learn', title:{en:'Lessons you answer inside the player', zh:'边看边练的课程'}, body:{en:'The home page leads with campaigns and featured courses; inside the player, questions appear over the video — picture choices, multiple choice and read-along — so practice never leaves the lesson.', zh:'首页以活动与精选课程为主；进入播放器后，看图选择、选择题与跟读等题目直接出现在视频上方，练习不离开课程。'}},
      {t:'full', src:'fd-learn.webp'},
      {t:'features', label:{en:'Key features', zh:'核心功能'}, items:[
        [{en:'Interactive player', zh:'互动播放器'}, {en:'Picture, choice and read-along questions inside the video.', zh:'看图选择、选择题与跟读题直接嵌在视频中。'}],
        [{en:'Material square', zh:'素材广场'}, {en:'Images, video, audio and documents grouped by unit, with multi-select.', zh:'图片、视频、音频与文档按单元归类，支持多选。'}],
        [{en:'Lesson preparation', zh:'备课'}, {en:'Pack materials into lessons and manage them by month.', zh:'把素材组合成素材包，按月份管理我的备课。'}],
        [{en:'AR & topics', zh:'AR 与专题'}, {en:'Create AR content and organise lessons into topics.', zh:'创建 AR 内容，并把课程整理成专题。'}],
        [{en:'Circles', zh:'圈子'}, {en:'A short-video feed of lessons from followed teachers.', zh:'关注老师的课程以短视频流的形式呈现。'}],
        [{en:'Onboarding', zh:'注册引导'}, {en:'Sign-in, basic info and interest tags shape what each user sees.', zh:'登录、基本信息与兴趣标签，决定每位用户看到的内容。'}]]},
      {t:'chapter', n:'Prepare', title:{en:'Lesson prep from a shared library', zh:'从素材库开始备课'}, body:{en:'Teachers browse the material square by unit, pick what they need and add it to a new or existing material pack; finished lessons are listed by month with play counts and likes.', zh:'老师在素材广场按单元浏览素材，选中后加入新建或已有的素材包；完成的备课按月份列出，并显示播放次数与点赞人数。'}},
      {t:'pair', srcs:['fd-mat2.webp','fd-prep2.webp']},
      {t:'text', label:{en:'Profile & circles', zh:'我的与圈子'}, body:{en:'The profile collects history, favourites and the circles a user follows; circles play as a full-screen video feed.', zh:'「我的」集中历史记录、收藏与已关注的圈子；圈子以全屏短视频流的方式播放。'}},
      {t:'full', src:'fd-me.webp'},
      {t:'text', label:{en:'Sign-in & onboarding', zh:'登录与注册引导'}, body:{en:'After the splash screen, users sign in with a phone number and code, then fill in basic info and pick interest tags.', zh:'启动页之后，用户使用手机号与验证码登录，再填写基本信息并选择兴趣标签。'}},
      {t:'full', src:'fd-sign.webp'},
      {t:'text', label:{en:'All screens', zh:'全部页面'}, body:{en:'The full set of mini program screens, from lessons and materials to AR, topics, profile and sign-in.', zh:'小程序的全部页面：从课程、素材到 AR、专题、个人资料与登录注册。'}},
      {t:'full', src:'fd-wall.webp'}
    ] },
  { id:'tennis-log', focus:'50% 50%', filters:['mobile'], name:{en:'Tennis Log', zh:'网球记'}, year:'2024',
    cat:{en:'Tennis Events & Courts · WeChat Mini Program', zh:'网球赛事与约球 · 微信小程序'},
    tags:['Mini Program','Sports','Community'],
    role:{en:'UI Designer', zh:'UI 设计师'}, client:{en:'Dongguan Fandou Technology', zh:'东莞凡豆科技'}, platform:{en:'WeChat mini program', zh:'微信小程序'},
    desc:{en:'Tennis Log is a WeChat mini program for tennis players, juniors and their parents. It brings together tournaments and sign-up across cities, open-play sessions on local courts, city and honour rankings, tennis travel to major events, and membership and a gear store. I designed the UI of the mini program.',
          zh:'网球记是一款服务网球爱好者、青少年球员与家长的微信小程序：汇集各地网球赛事与报名、球场约球畅打与接龙、城市与荣誉排行榜，以及网球观赛游、会员权益与装备商城等服务。我负责小程序的 UI 设计。'},
    layout:[
      {t:'chapter', n:'Events', title:{en:'Every tournament in one place', zh:'赛事一站汇集'}, body:{en:'The home page gathers tournaments by city, the national associations and their series, and quick entries for hosting events, venues, history and the event calendar.', zh:'首页按城市汇集近期赛事，集中展示中国网协等各级协会与系列赛，并提供我要办赛、场馆地图、历史赛事与赛事日历等快捷入口。'}},
      {t:'full', src:'wq-home.webp'},
      {t:'features', label:{en:'Key features', zh:'核心功能'}, items:[
        [{en:'Events & sign-up', zh:'赛事与报名'}, {en:'Tournaments filtered by city, age group and series, with live scores and registration.', zh:'按城市、组别与系列赛筛选赛事，查看实时比分并在线报名。'}],
        [{en:'Tennis travel', zh:'网球观赛游'}, {en:'Trips built around major events, with travel guides users can write and share.', zh:'围绕重要赛事的观赛旅游项目，用户可以撰写并分享出行攻略。'}],
        [{en:'Open play', zh:'约球畅打'}, {en:'Hosts post court sessions with time, level and price; players join from a list.', zh:'发起人发布球场畅打的时间、水平与价格，球友在接龙列表中直接加入。'}],
        [{en:'Rankings & honours', zh:'排行与荣誉'}, {en:'City rankings by age group and an honour board that tracks each junior’s level.', zh:'按年龄组的城市排行榜，以及记录每位小球员等级的荣耀榜。'}],
        [{en:'Membership & store', zh:'会员与商城'}, {en:'Gold membership, points exchange and a store for rackets and gear.', zh:'金卡会员、积分兑换，以及球拍与装备商城。'}],
        [{en:'Referees & organisers', zh:'裁判与机构'}, {en:'Referee profiles and applications, organiser pages and promotion volunteers.', zh:'裁判员主页与资料申请、办赛单位详情，以及推广志愿者。'}]]},
      {t:'text', label:{en:'Tennis travel', zh:'网球观赛游'}, body:{en:'Trips are planned around tournaments — filtered by date, destination and event size — and each trip page lists the venue, nearby courts and sights. Users can add their own guides with photos and recommended courts.', zh:'观赛游围绕赛事规划行程，可按出发日期、目的地与比赛规模筛选；详情页列出比赛场馆、周边球场与景点。用户也可以发布带图片和推荐球场的出行攻略。'}},
      {t:'full', src:'wq-tour.webp'},
      {t:'chapter', n:'Play', title:{en:'Open play on local courts', zh:'约球畅打'}, body:{en:'A host sets the court, time, level and price per person; players join from the list, and refunds are handled in the same flow.', zh:'发起人设置球场、时间、水平要求与人均价格，球友在接龙列表中报名加入，退款也在同一流程中完成。'}},
      {t:'full', src:'wq-court.webp'},
      {t:'text', label:{en:'Rankings & honours', zh:'排行与荣誉'}, body:{en:'City rankings are split by age group and gender, and the honour board turns a junior’s results into levels parents can follow — with up to three children linked to one account.', zh:'城市排行榜按年龄组与性别划分；荣耀榜把小球员的比赛成绩转化为家长看得懂的等级，一个账号可以绑定多个孩子。'}},
      {t:'full', src:'wq-rank.webp'},
      {t:'text', label:{en:'Membership & profile', zh:'会员与个人中心'}, body:{en:'Gold membership, points exchange and the gear store sit alongside the profile. Referees have their own profile and application pages, and users can submit travel guides and event details online.', zh:'金卡会员、积分兑换、装备商城与个人中心放在一起；裁判员有自己的主页与资料申请；用户还可以在线提交出行攻略和活动资料。'}},
      {t:'full', src:'wq-member.webp'},
      {t:'pair', srcs:['wq-me.webp','wq-ref.webp']},
      {t:'full', src:'wq-long.webp'},
      {t:'text', label:{en:'All screens', zh:'全部页面'}, body:{en:'The full set of mini program screens, from events, courts and rankings to travel, membership and profile.', zh:'小程序的全部页面：从赛事、畅打与排行榜，到观赛游、会员与个人中心。'}},
      {t:'full', src:'wq-wall.webp'}
    ] },
  { id:'verseport', focus:'0% 50%', filters:['mobile','web'], name:{en:'VersePort', zh:'VersePort'}, year:'2022 — 2024',
    cat:{en:'Web3 Metaverse · App / Website / 3D Editor', zh:'Web3 元宇宙 · App / 官网 / 3D 编辑器'},
    tags:['Web3','3D Scenes','Editor UI'],
    role:{en:'UI Designer (lead on redesign)', zh:'UI 设计师（主导改版）'}, client:{en:'Fanduola Information Technology', zh:'番多拉信息科技'}, platform:{en:'App · Website · 3D scene editor', zh:'App · 官网 · 3D 场景编辑器'},
    desc:{en:'A Web3 metaverse platform for creative ownership and immersive experiences — digital-work rights confirmation and the decentralised VP Star World. I led the app and website redesign, designed the 3D scene-editor UI, and worked on VP Star World and brand showroom visuals.',
          zh:'VersePort 是一个专注于用户创意承载与沉浸式体验的 Web3.0 元宇宙平台，核心业务包含数字作品确权与去中心化元宇宙场景（VP 星世界）。我主导 App 与官网视觉改版，负责场景编辑器 UI/交互设计，并参与 VP 星世界及品牌虚拟展厅的场景视觉设计。'},
    challenge:{en:'The app combines collectible browsing, trading and 3D scene touring — one-handed portrait use and game-like landscape controls in the same product.',
          zh:'App 涵盖数字藏品浏览、交易及 3D 场景游览，需兼顾竖屏单手操作与横屏游戏式操控两种使用方式。'},
    solution:{en:'Kept one brand language but defined separate portrait and landscape layout and interaction specs — content, control placement and touch areas for every screen ratio.',
          zh:'在统一品牌视觉的基础上，分别制定横竖屏布局与交互规范，适配不同屏幕比例下的内容展示、控件位置及操作区域。'},
    results:[['0→1',{en:'Scene editor, VP Star World & showrooms',zh:'场景编辑器、VP 星世界与元宇宙展厅'}],['2',{en:'Layout specs: portrait & landscape',zh:'套横竖屏布局与交互规范'}],['3D',{en:'Brand showrooms launched (Longyushu, Lingfei…)',zh:'龙榆树家居、领飞科技等品牌展厅落地'}]],
    layout:[
      {t:'features', label:{en:'Key features', zh:'核心功能'}, items:[
        [{en:'Market & home', zh:'市场与首页'}, {en:'Entry points for synthesis, the Star Diamond and Star Bean stores and rights exchange, with featured blind boxes and the collector ranking; the market page lists floor price, volume and change for every collectible.', zh:'首页聚合合成、星钻商城、星豆商城与权益兑换入口，展示精选盲盒与藏家排行榜；市场行情页列出每件数字藏品的地板价、交易量与涨跌。'}],
        [{en:'Brand hall', zh:'品牌馆'}, {en:'Brands such as RØDE and Dadao Youxing join as series, each with its own page of works on sale and bulk purchase.', zh:'RØDE、大道有行等品牌以系列形式入驻，每个系列有独立的作品页，支持批量购买。'}],
        [{en:'Work details', zh:'作品详情'}, {en:'Issuing series, description, rarity attributes, registration number and purchase notes for each digital work.', zh:'每件数字作品展示发行系列、作品描述、等级属性、作品登记号与购买须知。'}],
        [{en:'Achievements & badges', zh:'成就与徽章'}, {en:'Invite, share and Star Bean achievements with progress and one-tap claiming, backed by a full set of achievement badges.', zh:'邀请、分享、星豆等成就按进度领取，并配套整套成就徽章。'}],
        [{en:'Star Beans, levels & shop', zh:'星豆、等级与店铺'}, {en:'Star Bean income and history, daily rewards, level perks, and a personal shop for listing and consigning works.', zh:'星豆产出与收支明细、日常领取、等级特权，以及用于上架与寄售作品的个人店铺。'}],
        [{en:'VP Assistant', zh:'VP 助理'}, {en:'An in-app AI assistant for chat and image generation, with chat credits bought in packs.', zh:'内置 AI 助理，支持 AI 聊天与 AI 绘画，对话次数按套餐购买。'}]]},
      {t:'text', label:{en:'Home & market', zh:'首页与市场'}, body:{en:'The home page gathers synthesis, the Star Diamond and Star Bean stores and rights exchange, with featured blind boxes below. The market lists floor price, volume and change for every collectible so users can compare before buying; the collector ranking shows who holds the most works and links to their collections.', zh:'首页集中合成、星钻商城、星豆商城与权益兑换等入口，下方是精选盲盒与发售。市场行情列出每件藏品的地板价、交易量与涨跌，方便用户比较后再买入；藏家排行榜展示持有作品最多的用户，点进去可以查看对方的收藏。'}},
      {t:'full', src:'vp-home.webp'},
      {t:'text', label:{en:'Brand hall & works', zh:'品牌馆与作品'}, body:{en:'Brands such as RØDE and Dadao Youxing join the brand hall as series, each keeping its own visual identity. From the series page users can sort by price or listing time, search, and buy several works at once; a work page then shows the issuing series, description, rarity attributes and registration number.', zh:'RØDE、大道有行等品牌以系列形式入驻品牌馆，并保留各自的视觉风格。在系列页里，用户可以按价格或上架时间排序、搜索，也可以批量购买；进入单件作品，可以看到发行系列、作品描述、等级属性与作品登记号。'}},
      {t:'full', src:'vp-brand.webp'},
      {t:'pair', srcs:['vp-hall.webp','vp-work.webp']},
      {t:'text', label:{en:'Achievements & badges', zh:'成就与徽章'}, body:{en:'A growth system that rewards inviting friends, sharing and collecting. Every achievement has its own badge and detail page showing progress, from locked to ready to claimed; the invite page tracks how many friends have joined and the rewards still waiting.', zh:'以邀请好友、分享与收藏驱动的成长体系。每个成就都有独立的徽章与详情页，显示当前进度，以及未达成、可领取、已领取三种状态；邀请页记录已邀请的好友人数和待领取的奖励。'}},
      {t:'full', src:'vp-ach.webp'},
      {t:'full', src:'vp-badges.webp'},
      {t:'pair', srcs:['vp-ach2.webp','vp-invite.webp']},
      {t:'text', label:{en:'Profile & VP Assistant', zh:'我的与 VP 助理'}, body:{en:'The profile brings together assets, Star Bean income and history, daily rewards and a personal shop for listing and consigning works. The VP Assistant adds AI chat and AI drawing inside the app; chat credits are bought in packs, with the remaining balance always visible.', zh:'「我的」集中展示资产、星豆收支明细与每日领取，以及用于上架、寄售作品的个人店铺。VP 助理在应用内提供 AI 聊天与 AI 绘画，对话次数按套餐购买，剩余次数随时可见。'}},
      {t:'full', src:'vp-me.webp'},
      {t:'full', src:'vp-ai.webp'}
    ] },
  { id:'fanduola-editor', focus:'0% 50%', filters:['web','b2b'], name:{en:'VersePort Scene Editor', zh:'番多拉 · 场景编辑器'}, year:'2023',
    cat:{en:'Web3 · 3D Scene Editor / Asset Admin', zh:'Web3 元宇宙 · 3D 场景编辑器 / 资产后台'},
    tags:['3D Editor','Web','Admin'],
    role:{en:'UI/UX Designer · Design Lead', zh:'UI/UX 设计师 · 设计负责人'}, client:{en:'Fanduola Technology', zh:'番多拉科技'}, platform:{en:'Web', zh:'Web 端'},
    desc:{en:'The web-based 3D scene editor behind VersePort’s brand showrooms and VP Star World. Operators place “scene slots” — 3D booths, lights, digital humans, video, portals and annotations — into a live 3D view, and manage the models, materials and skyboxes those scenes are built from. I designed the editor’s UI and interaction and the asset console around it.',
          zh:'番多拉场景编辑器是 VersePort 用来搭建品牌虚拟展厅与 VP 星世界的 Web 端工具：运营人员在可交互的三维视图里放置 3D 展位、灯光、数字人、视频、传送门与标注等「场景位」，并统一管理搭建场景所需的模型、材质与天空盒资产。我负责编辑器与资产管理后台的 UI 与交互设计。'},
    results:[['10+',{en:'Scene-slot types in one editor',zh:'种场景位，同一套编辑结构'}],['3',{en:'Asset types: models, materials, skyboxes',zh:'类资产：模型、材质、天空盒'}],['1',{en:'Dark UI system shared with VersePort',zh:'套与 VersePort 统一的深色界面规范'}]],
    layout:[
      {t:'chapter', n:'Editor', title:{en:'One structure for every scene slot', zh:'一套结构，编辑所有场景位'}, body:{en:'The editor is the tool VersePort uses to build brand showrooms and VP Star World. Every slot type shares one layout: scenes on the left, an interactive 3D view in the centre, slot types on the right and an asset tray along the bottom.', zh:'场景编辑器是 VersePort 搭建品牌虚拟展厅与 VP 星世界的工具。每种场景位共用同一套结构：左侧是场景列表，中间是可交互的三维视图，右侧是场景位类型，底部是素材库。'}},
      {t:'full', src:'fdl3-main.webp'},
      {t:'text', label:{en:'Slot types', zh:'场景位类型'}, body:{en:'3D booths swap materials in place; a standing figure is set up as a digital-human guide; video slots hold product films; light slots offer spot, area and directional presets. Switching type only changes the tray at the bottom, so operators never relearn the screen.', zh:'3D 展位可以直接替换材质；静止人用来配置数字人讲解；视频位放置介绍视频；灯光位提供点光源、面光、定向光等多种预设。切换类型时只替换底部素材库，运营人员不必重新熟悉界面。'}},
      {t:'pair', srcs:['fdl3-human.webp','fdl3-video.webp']},
      {t:'full', src:'fdl3-light.webp'},
      {t:'text', label:{en:'Portals & marks', zh:'传送门与标注'}, body:{en:'Portals link scenes together, so visitors can walk from one showroom into another. Mark sets pin landmarks with an icon, a name and coordinates, and the bottom toolbar measures position and distance to help plan and check a scene.', zh:'传送门把多个场景串联起来，访客穿过即可前往另一个展厅或空间。标注集用图标、名称与坐标标出场景里的地标，底部工具栏提供坐标测量、距离测量与隐藏标注，方便规划与校对场景。'}},
      {t:'pair', srcs:['fdl3-portal.webp','fdl3-mark.webp']},
      {t:'chapter', n:'Assets', title:{en:'The library scenes are built from', zh:'搭建场景的资产库'}, body:{en:'3D models, skybox panoramas and materials are kept by type, each page previewing thumbnails as cards; materials appear as spheres. Every asset can be uploaded, edited and deleted.', zh:'3D 模型、天空盒全景图与材质按类型分页管理，卡片直接预览缩略图，材质库以材质球的形式呈现，均支持上传、编辑与删除。'}},
      {t:'full', src:'fdl3-assets.webp'},
      {t:'text', label:{en:'Access & dashboard', zh:'授权、数据与登录'}, body:{en:'The dashboard totals grids and spaces and charts visitor ranking and trends. The grant list manages the rights each grid (space) gives and receives, with expiry dates; the login page carries VersePort’s dark tech look.', zh:'首页数据统计汇总格子与空间数量，并用图表展示访问人数排行与趋势；格子授权列表管理每个格子（空间）对外授予与获得的使用权限及到期时间；登录页延续 VersePort 的深色科技视觉。'}},
      {t:'full', src:'fdl3-stats.webp'},
      {t:'pair', srcs:['fdl3-grant.webp','fdl3-login.webp']},
      {t:'full', src:'fdl3-wall.webp'}
    ] },
  { id:'yingjibao', focus:'0% 50%', filters:['mobile'], name:{en:'Yingjibao', zh:'应急保'}, year:'2024',
    cat:{en:'Community E-commerce & Emergency Supply · App + Delivery Mini Program', zh:'社区电商 · 应急保供 · App + 配送端小程序'},
    tags:['App','Mini Program','Public Service'],
    role:{en:'UI/UX Designer · Design Lead', zh:'UI/UX 设计师 · 设计负责人'}, client:{en:'Yingjibao Technology', zh:'鹰玑堡科技有限公司'}, platform:{en:'Mobile app · WeChat mini program', zh:'手机 App · 微信小程序'},
    desc:{en:'Yingjibao is a community e-commerce platform built on neighbourhood emergency stations and central kitchens. Day to day it is a value-for-money shop for groceries, meals and goods; in an emergency the same network handles pre-orders, free claims and delivery of emergency supplies, working with local government emergency services. I led the design of the platform — the user app, the delivery mini program for drivers and volunteers, and the admin console.',
          zh:'应急保是一个以社区应急站、中央厨房为基站的社区电商平台：平时主打便宜实惠，用户可以买菜、点餐、购物；遇到突发情况，同一张网络又能配合政府应急工作，承担应急物资的预定、申领与配送。我作为设计负责人主导整套产品的 UI/UX 设计——用户端 App、司机与志愿者使用的配送端小程序，以及管理后台。'},
    results:[['5',{en:'Shopping channels on the home page',zh:'个首页频道：推荐、应急购、有饭、生鲜、粮油'}],['2',{en:'Emergency lines: group pre-order & free claim',zh:'条应急物资通道：预定团购与免费申领'}],['2',{en:'Delivery roles: driver & volunteer',zh:'种配送身份：司机与志愿者'}]],
    layout:[
      {t:'chapter', n:'User app · 01', title:{en:'Home & channels', zh:'首页与频道'}, body:{en:'Recommended, Emergency, Meals, Fresh and Grain & Oil, with city and station switching at the top. Every channel can switch to a full-screen video feed where a product card leads straight to purchase.', zh:'首页按推荐、应急购、有饭、生鲜、粮油五个频道组织商品，顶部切换城市与小区应急站；每个频道都能切换成全屏短视频，底部商品卡片一键进入购买。'}},
      {t:'full', src:'yj4-home.webp'},
      {t:'pair', srcs:['yj4-video.webp','yj4-search.webp']},
      {t:'chapter', n:'User app · 02', title:{en:'Emergency supplies', zh:'应急物资'}, body:{en:'Group pre-orders show tiered prices and progress to the next tier; free claims are made by quota for the user or family and collected at the bound station. Binding a station and verifying identity come first, then the flow returns the user to where they left off.', zh:'预定团购按阶梯价展示成团进度；免费申领按名额为自己或家人申请，到绑定的应急站领取。申领前先绑定应急站、完成实名认证，完成后自动回到原流程。'}},
      {t:'full', src:'yj4-emg.webp'},
      {t:'pair', srcs:['yj4-claim.webp','yj4-bind.webp']},
      {t:'chapter', n:'User app · 03', title:{en:'Shopping & orders', zh:'购物与订单'}, body:{en:'Carts are grouped by shop; checkout offers express delivery or station pick-up with a time slot. Pick-up orders generate a QR code to show at the station, deliveries are tracked on a map, and reviews come with photos.', zh:'购物车按店铺分组；下单时选择应急保快送或应急站自取并预约时间段。自取订单生成领取二维码，配送订单在地图上查看物流轨迹，评价支持图文。'}},
      {t:'full', src:'yj4-buy.webp'},
      {t:'full', src:'yj4-order.webp'},
      {t:'full', src:'yj4-more.webp'},
      {t:'chapter', n:'Delivery · 01', title:{en:'Orders & loading', zh:'抢单与装车'}, body:{en:'The delivery mini program serves drivers and community volunteers. Each loading list shows pick-up shops, destination station, time, distance, weight and fee; drivers follow a route that links several shops, then check every order before setting off.', zh:'配送端小程序服务司机与社区志愿者。每张装车单标明取货商家、送达应急站、用时、里程、重量与运费；司机按取货路线串联多个商家，出发前逐笔核对订单。'}},
      {t:'full', src:'yj4-task.webp'},
      {t:'pair', srcs:['yj4-load.webp','yj4-nav.webp']},
      {t:'chapter', n:'Delivery · 02', title:{en:'Sign-off & earnings', zh:'签收与收入'}, body:{en:'A pick-up route links several shops and one tap opens WeChat navigation; on arrival the order is signed off and its fee recorded. Earnings can be viewed for today, in total or for a custom period, and volunteers get their own delivery list and ranking.', zh:'取货路线图串起多个商家，配送中一键调起微信导航；送达后确认签收并记录本单运费，收入可按今日、累计或自定义时间段查看，志愿者有独立的派送列表与排行榜。'}},
      {t:'full', src:'yj4-income.webp'},
      {t:'full', src:'yj4-dmore.webp'}
    ] },
  { id:'hyperlearn', focus:'0% 50%', filters:['web'], name:{en:'Hyper-Learn Website', zh:'海伯伦官网'}, year:'2019',
    cat:{en:'Education · Website & Mobile Site', zh:'教育培训 · 官网与手机站'},
    tags:['Website','Mobile Site','Corporate'],
    role:{en:'UI Designer (sole designer)', zh:'UI 设计师（独立完成）'}, client:{en:'Hyper-Learn Technology', zh:'海伯伦科技'}, platform:{en:'Website · Mobile site', zh:'官网 · 手机站'},
    desc:{en:'Hyper-Learn Technology (Shenzhen) is a wholly owned mainland subsidiary of the Hong Kong-listed ISP Global, focused on non-degree education and bringing training companies together. Its website has a desktop and a mobile version, introducing the company, its news and its cases.',
          zh:'海伯伦科技（深圳）有限公司是香港上市公司 ISP Global 在大陆设立的全资子公司，主营非学历教育，整合培训企业资源。官网包含 Web 端与手机站两部分，用于介绍公司业务、新闻资讯与案例。'},
    layout:[
      {t:'natural', src:'assets/img/boards/hyperlearn-p22.webp', h:1340},
      {t:'natural', src:'assets/img/boards/hyperlearn-p23.webp', h:1336}
    ] },
  { id:'graphic', focus:'60% 50%', filters:['brand'], name:{en:'Early Graphic Work', zh:'早期平面作品'}, year:'—',
    cat:{en:'VI · Posters · Icons · Practice', zh:'VI · 海报 · 图标 · 练习'},
    tags:['VI','Poster','Icon'],
    role:{en:'Designer', zh:'设计'}, client:{en:'Various clients · personal practice', zh:'合作企业 · 个人练习'}, platformLabel:{en:'Discipline', zh:'设计类型'}, platform:{en:'VI · Campaign pages · Posters · Icons', zh:'VI · 专题长图 · 节日海报 · 图标'},
    desc:{en:'A collection of earlier graphic and visual work: logos and VI for companies I worked with, campaign long pages, holiday and solar-term posters, realistic icons and everyday practice.',
          zh:'早期平面与视觉作品合集：为合作企业设计的标志与 VI、运营专题长图、节日与节气海报，以及写实图标和平时练习。'},
    layout:[
      {t:'natural', src:'assets/img/boards/graphic-p26.webp', h:1336},
      {t:'natural', src:'assets/img/boards/graphic-p27.webp', h:1342},
      {t:'natural', src:'assets/img/boards/graphic-p28.webp', h:1340},
      {t:'natural', src:'assets/img/boards/graphic-p29.webp', h:1342},
      {t:'natural', src:'assets/img/boards/graphic-p30.webp', h:1344},
      {t:'natural', src:'assets/img/boards/graphic-p31.webp', h:1329},
      {t:'natural', src:'assets/img/boards/graphic-p32.webp', h:1336}
    ] },
  { id:'chenghe', focus:'0% 50%', filters:['mobile','web','fintech'], name:{en:'Chenghe Tianxia', zh:'诚和天下'}, year:'2017',
    cat:{en:'P2P Lending · Mini Program & Website', zh:'互联网金融 · 小程序与官网'},
    tags:['Mini Program','Fintech','Website'],
    role:{en:'UI Designer (sole designer)', zh:'UI 设计师（独立完成）'}, client:{en:'Chenghe Tianxia', zh:'诚和天下'}, platform:{en:'WeChat mini program · Website', zh:'微信小程序 · 官网'},
    desc:{en:'A P2P finance platform for real-time lending and investment. I designed the WeChat mini program and the matching company website.',
          zh:'诚和天下是一个可以实时进行借贷与投资交易的 P2P 金融平台。我负责微信小程序及与之配套的官网的界面设计。'},
    layout:[
      {t:'natural', src:'assets/img/boards/chenghe-p20.webp', h:1342},
      {t:'natural', src:'assets/img/boards/chenghe-p21.webp', h:1334}
    ] },
  { id:'nucleus', focus:'0% 50%', filters:['web','b2b'], name:{en:'Paternity Lab System', zh:'亲权鉴定系统'}, year:'2015 — 2017',
    cat:{en:'Healthcare Management · PC & Mobile', zh:'医疗管理 · PC 与移动端'},
    tags:['Lab System','PC & Mobile','Components'],
    role:{en:'UI Designer · Design Lead', zh:'UI 设计师 · 设计主管'}, client:{en:'Shenzhen Hezi Gene Technology', zh:'深圳核子基因科技'}, platform:{en:'PC · Mobile', zh:'PC · 移动端'},
    desc:{en:'Version 2.0 of a paternity-testing management system used by labs, operations and clients. I led PC and mobile UI and interaction, worked with product, lab and engineering teams on the process, and built the visual spec and shared components.',
          zh:'亲权鉴定管理系统 V2.0，服务于实验室、运营及用户。我主导 PC 与移动端的 UI/交互设计，对接产品、实验室与开发团队参与流程梳理，并建立视觉规范与通用组件。'},
    challenge:{en:'Lab staff, operations and end users each had different needs and complaints about the old system’s screens and flows.',
          zh:'实验室、运营及用户对原系统界面与业务流程各有不同的使用反馈与诉求。'},
    solution:{en:'Collected feedback with the product team, streamlined interfaces and business flows, and shipped iterative versions; also coordinated the group and branch websites, mobile and franchise sites.',
          zh:'与产品团队梳理各方反馈，优化系统界面与业务操作流程并完成版本迭代；同时统筹集团及多家分公司官网、手机站和招商站设计。'},
    results:[['V2.0',{en:'PC & mobile management system',zh:'PC 与移动端管理系统'}],['1',{en:'Visual spec & shared component set',zh:'套视觉规范与通用组件'}],['N+',{en:'Branch websites & mobile sites coordinated',zh:'家分公司官网与手机站统筹'}]],
    layout:[
      {t:'natural', src:'assets/img/boards/nucleus-p24.webp', h:1331},
      {t:'natural', src:'assets/img/boards/nucleus-p25.webp', h:1332}
    ] },
  { id:'zudian', focus:'0% 50%', filters:['mobile'], name:{en:'Power Rental', zh:'租电小程序'}, year:'2017',
    cat:{en:'Power-Bank Rental · WeChat Mini Program', zh:'共享充电宝 · 微信小程序'},
    tags:['Mini Program','Map','Local Services'],
    role:{en:'UI Designer (sole designer)', zh:'UI 设计师（独立完成）'}, client:{en:'Zudian Technology', zh:'租电科技'}, platform:{en:'WeChat mini program', zh:'微信小程序'},
    desc:{en:'A WeChat mini program that shows users the power banks available nearby in real time and lets them rent one on the spot. It also recommends nearby shops, and rental points can be exchanged for coupons from local merchants.',
          zh:'租电微信小程序帮助用户实时查询附近的充电宝并即时租借，同时推荐周边的商家店铺；用户还可以用租借积分兑换附近商家的优惠券，为日常生活带来更多便捷。'},
    layout:[
      {t:'natural', src:'assets/img/boards/zudian-p18.webp', h:1330},
      {t:'natural', src:'assets/img/boards/zudian-p19.webp', h:1342}
    ] },
];

/* ✎ SHOTS — case-study gallery images per project (assets/img/shots/<id>-N.webp).
   Layout in the case view: [1 full width] [2 | 3 side by side] [4 full width] */
PROJECTS.forEach(p => { if (!p.shots) p.shots = [1, 2, 3, 4].map(n => `assets/img/shots/${p.id}-${n}.webp`); });

/* ✎ FILTERS — archive filter chips (a project shows up under every id in its `filters`) */
const FILTERS = [
  { id:'all', label:{en:'All', zh:'全部'} },
  { id:'ai', label:{en:'AI', zh:'AI 产品'} },
  { id:'mobile', label:{en:'App & Mini', zh:'App · 小程序'} },
  { id:'web', label:{en:'Web', zh:'Web · 官网'} },
  { id:'b2b', label:{en:'B-end', zh:'B 端后台'} },
  { id:'screen', label:{en:'Terminal & Screen', zh:'终端 · 大屏'} },
  { id:'fintech', label:{en:'Fintech', zh:'金融'} },
  { id:'brand', label:{en:'Brand & IP', zh:'品牌 · IP'} },
];
const ARC_PAGE = window.ARC_PAGE || 9;   // cards per page (3 rows × 3); "View more" reveals the next page

/* ---------------------------------------------------------
   ✎ SOCIALS — add a profile once it has work worth showing; empty list = the row stays hidden
   e.g. { name:'Dribbble', url:'https://dribbble.com/you' }, { name:'站酷 ZCOOL', url:'https://www.zcool.com.cn/u/…' }
--------------------------------------------------------- */
const SOCIALS = [];

/* ---------------------------------------------------------
   ✎ ZH — Chinese copy (English lives in index.html)
--------------------------------------------------------- */
const ZH = {
  'about.t1':'你好，我是','about.t2':'廖佳威','about.t3':'LIAO JIAWEI','about.role':'资深 UI/UX 设计师 · 深圳',
  'nav.lab':'视觉探索','pl.sub':'作品集 — 精选作品 2015 → 2026','lab.label':'视觉探索','lab.title':'视觉<em>探索</em>','lab.hint':'悬停细看 · 点击打开大图','lab.v':'垂直','lab.h':'水平','lab.works':'件作品 · AIGC / 3D / 生成式','lab.close':'关闭',
  'lab.desc':'AIGC、3D 与生成式实验——不以商业交付为目的，对材质、光影与形态的个人探索。',
  'as.2s':'大','as.3s':'类',
  'arc.list':'列表','arc.grid':'卡片','arc.more':'查看全部项目','arc.less':'收起',
  'aw.5y':'2022–24',
  'aw.5p':'VersePort',
  'aw.5w':'品牌 3D 虚拟展厅落地',
  'aw.5o':'龙榆树家居 · 领飞科技',
  'aw.4y':'2017–22',
  'aw.4p':'App · PC · 官网',
  'aw.4w':'多端产品升级 · 获公司绩效奖励',
  'aw.4o':'阿尔法国际证券',
  'aw.3y':'2024–26',
  'aw.3p':'政企平台',
  'aw.3w':'官网、管理后台与 Logo',
  'aw.3o':'发改委综合数字赋能平台',
  'aw.2y':'2024–26',
  'aw.2p':'星亢智算',
  'aw.2w':'AI 算力平台三端设计，0→1',
  'aw.2o':'中科星云',
  'aw.1y':'合作',
  'aw.1p':'中粮智尚',
  'aw.1w':'小程序改版、咖啡机终端与运维后台',
  'aw.1o':'中粮集团',
  'exp.3c':'阿尔法国际证券',
  'exp.2c':'番多拉信息科技',
  'exp.1c':'星云数智科技',
  'st.3s':'类',
  'st.2s':'大',
  'pl.loading':'正在加载体验',
  'nav.work':'作品','nav.about':'关于','nav.exp':'经历','nav.contact':'联系','nav.city':'深圳','nav.talk':'联系我',
  'hero.avail':'求职中 · 深圳 / 东莞 / 广州','hero.role':'资深 UI/UX 设计师 · 10 年全链路设计',
  'hero.l1':'以专业','hero.l2':'构建体验，','hero.l3':'探索设计<em>新边界。</em>',
  'hero.sub':'廖佳威，资深 UI/UX 设计师，10 年全链路设计经验，项目涵盖 AI 算力平台、金融交易、智能零售、医疗管理、政企平台与 Web3。',
  'hero.cta':'浏览精选作品','hero.hold':'长按<br>点燃','hero.scroll':'向下滚动探索',
  'mq.1':'界面设计','mq.2':'体验策略','mq.3':'设计系统','mq.4':'动效设计','mq.5':'原型设计','mq.6':'三维视觉',
  'intro.label':'简介',
  'intro.text':'我是廖佳威，一名拥有 10 年全链路经验的资深 UI/UX 设计师。具备 AI 项目 0 到 1 设计落地与产品改版迭代经验，从需求梳理、UI/交互设计，到规范制定、设计交付与上线走查，覆盖 App、小程序、Web 平台、PC 客户端、管理后台、智能终端及数据可视化大屏。',
  'intro.m1k':'专注','intro.m1v':'AI 产品 · B 端平台 · 金融交易','intro.m2k':'现居','intro.m2v':'深圳 · 意向深圳 / 东莞 / 广州','intro.m3k':'学历','intro.m3v':'本科',
  'work.label':'精选作品','work.title':'精选<em>作品</em>','work.desc':'十年实践中的真实项目——AI 算力、智能零售、证券交易、Web3 元宇宙与实验室管理系统。',
  'idx.h1':'项目','idx.h2':'领域','idx.h3':'年份',
  'st.1':'年 UI/UX 设计经验','st.2':'行业领域：AI、金融、零售、医疗、政企、Web3','st.3':'终端形态，从 App 到数据大屏','st.4':'算力节点，由星亢智算平台设计支撑',
  'about.label':'关于我','about.title':'设计者、思考者<em>与创造者。</em>',
  'about.p1':'资深 UI/UX 设计师，十年全链路经验，现居深圳。曾任职星云数智科技、番多拉信息科技、阿尔法国际证券与核子基因，负责 AI 算力平台、证券交易、智能零售与 Web3 产品的界面与交互设计。',
  'about.p2':'我能独立完成竞品分析、需求梳理、UI/交互设计、规范制定、设计交付与上线走查，也带过团队做多项目统筹与进度把控。近几年把 Midjourney、GPT Image、Gemini、即梦等 AI 工具接进了日常工作流，用于创意探索与设计提效。',
  'about.sign':'廖佳威 — 资深 UI/UX 设计师','about.ph':'[ 肖像占位 — 请替换为你的照片 ]',
  'caps.title':'核心能力','caps.sub':'我能为团队带来什么',
  'cap.1t':'UI 与交互设计','cap.1d':'覆盖 App、小程序、Web、PC 客户端与智能终端的全流程界面与交互设计。',
  'cap.2t':'AI 产品 0→1','cap.2d':'AI 助手、知识库、智能体平台与算力平台，从 0 到 1 设计落地。',
  'cap.3t':'设计规范与组件','cap.3d':'视觉与组件规范制定、设计交付与上线走查，保障多端产品体验一致。',
  'cap.4t':'B 端与数据可视化','cap.4d':'管理后台、监控系统与数据大屏，让高密度信息清晰易读。',
  'cap.5t':'品牌与运营设计','cap.5d':'Logo/VI、企业画册、展会海报、H5 活动与运营专题设计。',
  'cap.6t':'3D 与 AI 提效','cap.6d':'Blender 3D 场景设计，以及 Midjourney、GPT Image 等 AI 工具辅助创意与提效。',
  'tools.label':'工具箱',
  'exp.label':'工作经历','exp.title':'职业<em>轨迹</em>',
  'exp.1r':'UI/UX 设计师','exp.1l':'系统研发部','exp.1d':'独立负责星亢智算平台 PC 客户端、Web 及运营后台的 UI/交互设计，以及 AI 助手、知识库、UGS 智能体平台与容器云；独立完成星聊智能客服系统；负责发改委综合数字赋能平台官网/管理后台；承担公司品牌 Logo/VI 与宣传物料。',
  'exp.2r':'UI/UX 设计师','exp.2l':'技术部','exp.2d':'主导 VersePort App 与官网视觉改版及设计规范建设；负责 3D 场景编辑器界面，参与 VP 星世界及品牌展厅的场景视觉设计；负责 H5 活动页、海报与企业宣传物料。',
  'exp.3r':'UI 设计师','exp.3l':'网络运营部','exp.3d':'负责证券 App/PC 平台/官网的 UI/交互升级，覆盖行情、交易、打新及货币兑换；主导多端设计规范制定；负责 IPO 专题、开户及邀请活动等运营设计。',
  'exp.4c':'深圳核子基因科技','exp.4r':'设计主管','exp.4l':'技术部','exp.4d':'主导亲权鉴定管理系统 V2.0 的 PC 与移动端 UI/交互设计，建立视觉规范与通用组件；统筹集团及多家分公司官网、手机站与招商站设计，负责任务分工与质量把控。',
  'proc.label':'设计流程','proc.title':'从洞察<em>到落地</em>',
  'p.1t':'探索','p.1d':'竞品分析、需求梳理与用户反馈分析，找到真正值得解决的问题。','p.1a':'访谈','p.1b':'审计','p.1c':'工作坊',
  'p.2t':'定义','p.2d':'把洞察转化为策略——用户画像、旅程、信息架构与成功指标。','p.2a':'旅程','p.2b':'信息架构','p.2c':'指标',
  'p.3t':'设计','p.3d':'从线框到高保真 UI、动效研究与交互原型，并与真实用户持续迭代。','p.3a':'界面','p.3b':'动效','p.3c':'原型',
  'p.4t':'交付','p.4d':'输出设计规范、开发交付与上线走查，再根据反馈与数据持续迭代。','p.4a':'系统','p.4b':'交接','p.4c':'走查',
  'aw.label':'客户','aw.title':'客户<em>与认可</em>','aw.h1':'机构','aw.h2':'我的工作','aw.h3':'项目','aw.h4':'时间',
  'aw.note':'* 以上公司与客户均来自简历中的真实项目经历。',
  'ct.label':'联系','ct.l1':'期待与你','ct.l2':'<em>共事。</em>',
  'ct.lead':'正在寻找资深 UI/UX 设计岗位的全职机会。邮件是联系我最好的方式——完整简历与项目案例可按需提供。',
  'ct.send':'写邮件给我','ct.cv':'索取完整简历','ct.copy':'复制邮箱',
  'ct.k1':'状态','ct.v1':'求职中','ct.k2':'现居','ct.v2':'中国 · 深圳（GMT+8）','ct.k3':'意向岗位','ct.v3':'资深 UI/UX · 产品设计','ct.k4':'回复','ct.v4':'通常 1 个工作日内',
  'f.name':'你的名字','f.email':'邮箱地址','f.type':'我感兴趣的方向','f.t1':'产品界面','f.t2':'体验策略','f.t3':'设计系统','f.t4':'网站','f.t5':'动效','f.budget':'预算','f.msg':'聊聊你的项目','f.send':'发送咨询',
  'ft.nav':'导航','ft.mail':'邮箱','ft.top':'顶部','ft.social':'社交','ft.local':'当地时间','ft.tz':'GMT+8 · 深圳','ft.made':'以极致之心设计与开发',
  'case.ov':'项目概述','case.prev':'上一个','case.nextB':'下一个','case.close':'关闭','case.prevP':'上一个项目','case.nextP':'下一个项目','case.ch':'挑战','case.chd':'把一个复杂、数据密集的产品转化为轻松易用的界面——同时不丢失专业用户依赖的深度。','case.so':'解决方案','case.sod':'一套由组件、动效原则与内容模式组成的模块化系统，并经过三轮可用性测试验证。','case.next':'下一个项目',
};
const UI = {
  en:{view:'View case', viewShort:'View', drag:'Drag', hold:'Hold', more:'View more', less:'Show less', role:'Role', client:'Company / client', platform:'Platform', year:'Period', copied:'Copied ✓', copy:'Copy address',
      errName:'Please tell me your name.', errMail:'Please enter a valid email.', errMsg:'A few words about your project, please.',
      sent:n=>`Thanks, ${n}! This demo form isn't connected to an inbox yet — please email liaojiawei321@163.com and I'll reply as soon as possible.`},
  zh:{view:'查看案例', viewShort:'查看', drag:'拖动', hold:'长按', more:'查看更多', less:'收起', role:'角色', client:'公司 / 客户', platform:'平台', year:'时间', copied:'已复制 ✓', copy:'复制邮箱',
      errName:'请填写你的名字。', errMail:'请填写有效的邮箱地址。', errMsg:'请简单描述你的项目。',
      sent:n=>`谢谢你，${n}！此表单为演示版本，尚未接入邮箱——请直接发送邮件至 liaojiawei321@163.com，我会尽快回复。`},
};
// 语言：手动选过的（localStorage 'ljw-lang-pick'，只在手动点切换时写入；旧键 'ljw-lang' 每次加载都会写入英文，已弃用）优先；否则按浏览器语言，中文（zh-*）显示中文，其它显示英文
let LANG = 'en';
let LANG_SAVED = false;
try { const s = localStorage.getItem('ljw-lang-pick'); if (s === 'zh' || s === 'en') { LANG = s; LANG_SAVED = true; } } catch (e) {}
if (!LANG_SAVED) {
  try {
    const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || navigator.userLanguage || ''];
    if (/^zh\b/i.test(String(langs[0] || ''))) LANG = 'zh';
  } catch (e) {}
}

/* ---------------------------------------------------------
   Split text
--------------------------------------------------------- */
const CJK = /[　-鿿＀-￯]/;
function splitEl(el) {
  const mode = el.dataset.split || 'words';
  // Non-translated elements keep their pristine markup so re-splitting never nests
  if (!el.hasAttribute('data-i18n')) { if (el._orig == null) el._orig = el.innerHTML; else el.innerHTML = el._orig; }
  const src = el.cloneNode(true);
  el.innerHTML = '';
  let i = 0;
  const walk = (node, parent) => {
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) {
        const tokens = n.textContent.split(/(\s+)/);
        tokens.forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { parent.appendChild(document.createTextNode(' ')); return; }
          // CJK: every glyph becomes its own word so lines can wrap
          const parts = CJK.test(tok) ? tok.match(/[　-鿿＀-￯]|[^　-鿿＀-￯]+/g) : [tok];
          parts.forEach(p => {
            const w = document.createElement('span'); w.className = 'w';
            if (mode === 'chars') {
              [...p].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.style.setProperty('--i', i++); w.appendChild(s); });
            } else {
              const s = document.createElement('span'); s.className = 'wi'; s.textContent = p; s.style.setProperty('--i', i++); w.appendChild(s);
            }
            parent.appendChild(w);
          });
        });
      } else if (n.nodeType === 1) {
        if (n.tagName === 'BR') { parent.appendChild(document.createElement('br')); return; }
        const c = n.cloneNode(false); parent.appendChild(c); walk(n, c);
      }
    });
  };
  walk(src, el);
}

/* ---------------------------------------------------------
   i18n
--------------------------------------------------------- */
const i18nEls = $$('[data-i18n]');
i18nEls.forEach(el => { el._en = el.innerHTML; });
function t(o) { return typeof o === 'object' ? (o[LANG] || o.en) : o; }
function applyLang(lang, save = true) {
  LANG = lang;
  root.lang = lang === 'zh' ? 'zh' : 'en';
  i18nEls.forEach(el => {
    const v = lang === 'zh' ? (ZH[el.dataset.i18n] ?? el._en) : el._en;
    el.innerHTML = v;
  });
  $$('[data-split]').forEach(splitEl);
  buildScrub();
  if (!stack.children.length) renderProjects(); else updateProjectText();
  renderArchive();
  rise.prep();
  lab.lang();
  setCvMail();
  proximity.collect();
  requestAnimationFrame(() => { fitFooter(); window.ScrollTrigger && ScrollTrigger.refresh(); });
  if (save) { try { localStorage.setItem('ljw-lang-pick', lang); } catch (e) {} }
}

/* ---------------------------------------------------------
   Projects (stack + index)
--------------------------------------------------------- */
const stack = $('#stack'), indexList = $('#indexList');
function renderProjects() {
  stack.innerHTML = PROJECTS.slice(0, 4).map((p, i) => `
    <article class="s-card" data-i="${i}" data-cursor="view">
      <div class="s-inner">
        <div class="s-media" style="--fp:${p.focus || '50% 50%'}">
          <img src="assets/img/${p.id}.webp" alt="${t(p.name)} — ${t(p.cat)}" loading="${i ? 'lazy' : 'eager'}">
        </div>
        <div class="s-shade"></div>
        <div class="s-top mono"><span class="pill">${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}</span><span class="pill s-year">${t(p.year)}</span></div>
        <div class="s-info">
          <div><span class="s-cat mono">${t(p.cat)}</span><h3 class="stack-title">${t(p.name)}</h3>
            <div class="s-tags">${p.tags.map(x => `<span>${x}</span>`).join('')}</div></div>
          <span class="s-btn" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>`).join('');
  bindProjects();
}

function updateProjectText() {
  $$('.s-card', stack).forEach(c => { const p = PROJECTS[+c.dataset.i]; $('.s-cat', c).textContent = t(p.cat); $('.stack-title', c).textContent = t(p.name); $('.s-year', c).textContent = t(p.year); $('img', c).alt = `${t(p.name)} — ${t(p.cat)}`; });
  if (window.__caseRelang) window.__caseRelang();
}

/* ---------------------------------------------------------
   Boot
--------------------------------------------------------- */
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (!REDUCED && window.Lenis) {
  lenis = new Lenis({ duration: 1.25, easing: x => Math.min(1, 1.001 - Math.pow(2, -10 * x)), smoothWheel: true, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const goTo = (target) => { if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 }); else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' }); else target.scrollIntoView({ behavior: 'smooth' }); };

if (FINE) document.body.classList.add('has-cursor');

/* ---------- Preloader ---------- */
(function preloader() {
  const pl = $('.preloader'), num = $('.pl-num'), bar = $('.pl-bar i'), curve = $('.pl-curve path');
  const counter = { v: 0 };
  let loaded = false;
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.all([fontsReady, new Promise(r => window.addEventListener('load', r, { once: true }))]).then(() => loaded = true);
  setTimeout(() => loaded = true, 4500);
  if (!REDUCED) gsap.fromTo('.pl-name .pl-w, .pl-sub', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .09, delay: .1 });
  const tl = gsap.timeline();
  tl.to(counter, { v: 86, duration: REDUCED ? .2 : 1.9, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(3, '0'); bar.style.transform = `scaleX(${counter.v / 100})`; } });
  tl.add(() => {
    const wait = () => loaded ? finish() : requestAnimationFrame(wait);
    wait();
  });
  function finish() {
    gsap.timeline()
      .to(counter, { v: 100, duration: .5, ease: 'power2.out', onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(3, '0'); bar.style.transform = `scaleX(${counter.v / 100})`; } })
      .to(curve, { attr: { d: 'M0 0 Q500 100 1000 0 L1000 0 L0 0Z' }, duration: .5, ease: 'power2.in' }, '+=.15')
      .to(pl, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<')
      .to(curve, { attr: { d: 'M0 0 Q500 0 1000 0 L1000 0 L0 0Z' }, duration: .6, ease: 'power2.out' }, '-=.5')
      .add(heroIntro, '-=.75')
      .add(() => { pl.style.display = 'none'; }, '+=.1');
  }
})();

function heroIntro() {
  HERO.ready = true;
  window.dispatchEvent(new CustomEvent('hero:intro'));
  $$('.hero-title .split').forEach((s, i) => { s.style.setProperty('--d', `${i * 120}ms`); s.classList.add('in'); setTimeout(() => s.classList.add('done'), 2600); });
  $$('.hero .reveal-up').forEach((s, i) => { s.style.setProperty('--d', `${350 + i * 120}ms`); s.classList.add('in'); });
  gsap.from('.nav > *', { y: -30, opacity: 0, duration: 1.2, stagger: .08, ease: 'expo.out', delay: .3 });
  gsap.from('.hero-scroll, .hero-coords', { opacity: 0, duration: 1.4, delay: .9 });
  if (lenis) lenis.start();
}

/* ---------- Reveal on view ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { const el = e.target; el.classList.add('in'); io.unobserve(el); if (el.closest('[data-proximity]')) setTimeout(() => el.classList.add('done'), 2400); } });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.split, .reveal-up').forEach(el => { if (!el.closest('.hero')) io.observe(el); });
// stagger siblings
$$('.intro-meta, .about-copy, .about-stats, .work .sec-head, .lab .sec-head').forEach(g => $$('.reveal-up', g).forEach((el, i) => el.style.setProperty('--d', `${i * 110}ms`)));
// footer word: stagger reveal + gentle wave on hover
$$('.ft-word .ch').forEach((c, i) => c.style.setProperty('--i', i * 2));

/* ---------- Number the visible section labels in order (hidden modules are skipped) ---------- */
(function renumber() {
  let n = 0;
  $$('.sec-label').forEach(l => { if (getComputedStyle(l.closest('section') || l).display === 'none') return; const sp = l.firstElementChild; if (sp) sp.textContent = `(${String(++n).padStart(2, '0')})`; });
})();

/* ---------- Intro scrub text ---------- */
let scrubST = null;
function buildScrub() {
  const el = $('[data-scrub]'); if (!el) return;
  const text = el.textContent;
  const tokens = LANG === 'zh' ? [...text] : text.split(/(\s+)/);
  el.innerHTML = tokens.map(tk => /^\s+$/.test(tk) ? tk : `<span class="sw">${tk}</span>`).join('');
  if (scrubST) scrubST.kill();
  const words = $$('.sw', el);
  const tw = gsap.to(words, { opacity: 1, stagger: .05, ease: 'none', paused: true });
  scrubST = ScrollTrigger.create({ trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: .6, animation: tw });
}

/* ---------- Nav: hide on scroll down, progress, hero scroll factor ---------- */
const nav = $('.nav'), prog = $('.progress i');
let lastY = 0;
function onScroll(y) {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  nav.classList.toggle('scrolled', y > 40);
  if (!document.body.classList.contains('menu-open')) nav.classList.toggle('hidden', y > lastY && y > innerHeight * .6);
  lastY = y;
  HERO.scroll = clamp(y / innerHeight, 0, 1.5);
}
if (lenis) lenis.on('scroll', e => onScroll(e.scroll)); else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

/* ---------- Anchors ---------- */
const FX = root.dataset.fx === 'transitions' && !REDUCED;
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const tgt = id === '#top' ? 0 : $(id); if (tgt === null) return;
  e.preventDefault(); closeMenu();
  if (FX && typeof fxJump === 'function') fxJump(tgt, a); else goTo(tgt);
}));
$('.to-top').addEventListener('click', () => goTo(0));

/* ---------- Clock ---------- */
function tick() {
  let s = '--:--';
  try { s = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Shanghai' }).format(new Date()); } catch (e) {}
  $$('.clock-time').forEach(c => c.textContent = s);
}
tick(); setInterval(tick, 15000);

/* ---------- Menu ---------- */
const burger = $('.burger');
function closeMenu() { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); if (lenis) lenis.start(); }
burger.addEventListener('click', () => {
  const open = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', String(open));
  if (lenis) open ? lenis.stop() : lenis.start();
});

/* ---------- Language switch ---------- */
const curtain = $('.lang-curtain');
gsap.set(curtain, { y: 0, yPercent: 101 });
let switching = false;
function switchLang() {
  if (switching) return;                      // ignore clicks while a switch is running
  switching = true;
  const next = LANG === 'en' ? 'zh' : 'en';
  const y = lenis ? lenis.scroll : scrollY;
  const swap = () => {
    try { applyLang(next); } catch (err) { console.error(err); }
    requestAnimationFrame(() => { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); });
  };
  if (REDUCED) { swap(); switching = false; return; }
  gsap.killTweensOf(curtain);
  gsap.timeline({ onComplete: () => { switching = false; gsap.set(curtain, { y: 0, yPercent: 101 }); } })
    .set(curtain, { y: 0, yPercent: 101 })
    .to(curtain, { yPercent: 0, duration: .55, ease: 'expo.inOut' })
    .add(swap)
    .to(curtain, { yPercent: -101, duration: .65, ease: 'expo.inOut' }, '+=.12');
  // safety net: never leave the curtain covering the page
  setTimeout(() => { if (switching) { switching = false; gsap.killTweensOf(curtain); gsap.set(curtain, { y: 0, yPercent: 101 }); } }, 3000);
}
$('.lang').addEventListener('click', switchLang);

/* ---------- Cursor ---------- */
const cursor = $('.cursor'), ring = $('.c-ring'), dot = $('.c-dot'), clabel = $('.c-label');
const mouse = { x: innerWidth / 2, y: innerHeight / 2 }, rpos = { x: mouse.x, y: mouse.y };
addEventListener('pointermove', e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  HERO.mx = (e.clientX / innerWidth) * 2 - 1; HERO.my = -(e.clientY / innerHeight) * 2 + 1;
}, { passive: true });
if (FINE) {
  gsap.ticker.add(() => {
    rpos.x = lerp(rpos.x, mouse.x, .16); rpos.y = lerp(rpos.y, mouse.y, .16);
    dot.style.transform = `translate(${mouse.x}px,${mouse.y}px) translate(-50%,-50%)`;
    const hs = cursor.classList.contains('is-holdable') ? 1 + HERO.hold * .35 : 1;
    ring.style.transform = `translate(${rpos.x}px,${rpos.y}px) translate(-50%,-50%) scale(${hs.toFixed(3)})`;
  });
  document.addEventListener('pointerover', e => {
    const v = e.target.closest('[data-cursor="view"],[data-cursor="drag"],[data-cursor="peek"]'), h = e.target.closest('[data-cursor="hide"]'), a = e.target.closest('a,button,.chip,input,textarea');
    const hd = !v && !h && !a && !!e.target.closest('.hero');
    cursor.classList.toggle('is-view', !!v); cursor.classList.toggle('is-hide', !v && !!h); cursor.classList.toggle('is-hover', !v && !h && !!a);
    cursor.classList.toggle('is-holdable', hd);
    cursor.classList.toggle('is-peek', !!v && v.dataset.cursor === 'peek');
    if (v) clabel.textContent = v.dataset.cursor === 'drag' ? UI[LANG].drag : UI[LANG].viewShort; else if (hd) clabel.textContent = UI[LANG].hold;
  });
  addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  document.addEventListener('mouseleave', () => gsap.to(cursor, { opacity: 0, duration: .3 }));
  document.addEventListener('mouseenter', () => gsap.to(cursor, { opacity: 1, duration: .3 }));
}

/* ---------- Magnetic ---------- */
if (FINE) $$('[data-magnetic]').forEach(el => {
  const k = parseFloat(el.dataset.magnetic) || .35;
  const xTo = gsap.quickTo(el, 'x', { duration: .8, ease: 'elastic.out(1,.4)' }), yTo = gsap.quickTo(el, 'y', { duration: .8, ease: 'elastic.out(1,.4)' });
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * k); yTo((e.clientY - r.top - r.height / 2) * k); });
  el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
});

/* ---------- Marquees (velocity reactive) ---------- */
$$('.marquee').forEach(mq => {
  const track = $('.mq-track', mq);
  for (let k = 0; k < 2; k++) { const c = track.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('[data-i18n]').forEach(n => { n._en = n.innerHTML; i18nEls.push(n); }); mq.appendChild(c); }
  const tracks = $$('.mq-track', mq);
  const base = parseFloat(mq.dataset.speed) || 1;
  let x = 0, dir = 1;
  gsap.ticker.add((time, dt) => {
    const v = lenis ? lenis.velocity : 0;
    if (Math.abs(v) > .5) dir = Math.sign(v);
    const speed = base * dir * (0.55 + Math.min(Math.abs(v) * .12, 6));
    const w = tracks[0].offsetWidth || 1;
    x -= speed * dt * .06;
    if (x < -w) x += w; if (x > 0) x -= w;
    tracks.forEach(tr => tr.style.transform = `translate3d(${x}px,0,0)`);
  });
});
if (lenis) {
  const skewTo = gsap.quickTo('.marquee-sec .marquee', 'skewX', { duration: .6, ease: 'power3' });
  lenis.on('scroll', e => skewTo(clamp(e.velocity * -.25, -8, 8)));
}

/* ---------- Projects: stack scale, videos, index preview, case open ---------- */
const preview = $('.index-preview'), pInner = $('.ip-inner');
PROJECTS.forEach(p => { const im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.loading = 'lazy'; im.src = `assets/img/${p.id}.webp`; pInner.appendChild(im); });
const pvids = $$('img', pInner);
const pp = { x: 0, y: 0, tx: 0, ty: 0, rot: 0 };
let stackTriggers = [];
function bindProjects() {
  stackTriggers.forEach(s => s.kill()); stackTriggers = [];
  const cards = $$('.s-card', stack);
  cards.forEach((c, i) => {
    c.addEventListener('click', e => openCase(+c.dataset.i, e));
    if (i < cards.length - 1 && !REDUCED) {
      const inner = $('.s-inner', c);
      const tw = gsap.fromTo(inner, { scale: 1, filter: 'brightness(1) saturate(1)', rotateX: 0 }, { scale: .9, filter: 'brightness(.42) saturate(.7)', rotateX: 4, ease: 'none', paused: true, immediateRender: false });
      stackTriggers.push(ScrollTrigger.create({ trigger: cards[i + 1], start: 'top bottom', end: 'top 12%', scrub: true, animation: tw }));
    }
  });
}
if (FINE) gsap.ticker.add(() => {
  pp.tx = mouse.x; pp.ty = mouse.y;
  const dx = pp.tx - pp.x;
  pp.x = lerp(pp.x, pp.tx, .12); pp.y = lerp(pp.y, pp.ty, .12);
  pp.rot = lerp(pp.rot, clamp(dx * .05, -12, 12), .1);
  preview.style.transform = `translate(${pp.x + 30}px,${pp.y - preview.offsetHeight / 2}px) rotate(${pp.rot}deg)`;
});

/* ---------- Archive: filters · list / card views · "view all" ---------- */
const archive = $('#archive'), arcGrid = $('#arcGrid'), arcFilters = $('.arc-filters'), arcMore = $('.arc-more'), moreBtn = $('.more-btn');
const arcState = { filter: 'all', view: 'grid', page: 1 };
const ARC = (() => { const n = /[?&]fill\b/.test(location.search) ? 5 : 1, a = []; for (let r = 0; r < n; r++) PROJECTS.forEach((p, i) => a.push(i)); return a; })();
if (window.Flip) gsap.registerPlugin(Flip);
const pad2 = n => String(n).padStart(2, '0');
function bindRow(row) {
  const i = +row.dataset.i;
  row.addEventListener('click', e => openCase(i, e));
  row.addEventListener('keydown', e => { if (e.key === 'Enter') openCase(i, e); });
  if (!FINE) return;
  row.addEventListener('pointerenter', () => {
    if (arcState.view !== 'list') return;
    pvids.forEach((v, k) => v.classList.toggle('on', k === i));
    preview.classList.add('on');
  });
  row.addEventListener('pointerleave', () => preview.classList.remove('on'));
}
function bindCard(card) {
  const i = +card.dataset.i;
  card.addEventListener('click', e => openCase(i, e));
  card.addEventListener('keydown', e => { if (e.key === 'Enter') openCase(i, e); });
}
function renderArchive() {
  const counts = id => id === 'all' ? ARC.length : ARC.filter(i => (PROJECTS[i].filters || []).includes(id)).length;
  arcFilters.innerHTML = FILTERS.filter(f => counts(f.id)).map(f => `<button class="arc-chip${f.id === arcState.filter ? ' on' : ''}" data-f="${f.id}" role="tab" aria-selected="${f.id === arcState.filter}"><span>${t(f.label)}</span><sup>${pad2(counts(f.id))}</sup></button>`).join('');
  indexList.innerHTML = ARC.map((i, k) => { const p = PROJECTS[i]; return `
    <li class="ix" data-i="${i}" data-k="${k}" data-cursor="view" tabindex="0">
      <span class="ix-title"><small>${pad2(k + 1)}</small><span class="ix-name">${t(p.name)}</span></span>
      <span class="ix-cat">${t(p.cat)}</span>
      <span class="ix-year">${t(p.year)}</span>
    </li>`; }).join('');
  arcGrid.innerHTML = ARC.map((i, k) => { const p = PROJECTS[i]; return `
    <article class="arc-card" data-i="${i}" data-k="${k}" data-cursor="view" tabindex="0">
      <div class="ac-media" style="--fp:${p.focus || '50% 50%'}"><img src="assets/img/${p.id}.webp" alt="${t(p.name)}" loading="lazy"><span class="ac-arrow" aria-hidden="true">↗</span></div>
      <div class="ac-body"><div class="ac-meta mono"><span>${pad2(k + 1)}</span><span>${t(p.year)}</span></div><h3 class="ac-title">${t(p.name)}</h3><p class="ac-cat">${t(p.cat)}</p></div>
    </article>`; }).join('');
  $$('.ix', indexList).forEach(bindRow);
  $$('.arc-card', arcGrid).forEach(bindCard);
  applyArchive(false);
}
function applyArchive(animate) {
  const matching = ARC.map((i, k) => k).filter(k => arcState.filter === 'all' || (PROJECTS[ARC[k]].filters || []).includes(arcState.filter));
  const limit = arcState.page * ARC_PAGE, shown = new Set(matching.slice(0, limit));
  const active = arcState.view === 'grid' ? arcGrid : indexList, passive = active === arcGrid ? indexList : arcGrid;
  const items = [...active.children];
  const state = animate && window.Flip && !REDUCED ? Flip.getState(items, { props: 'opacity' }) : null;
  const h0 = state ? active.offsetHeight : 0;
  [...items, ...passive.children].forEach(el => el.classList.toggle('is-off', !shown.has(+el.dataset.k)));
  if (state) { const h1 = active.offsetHeight; if (h1 !== h0) gsap.fromTo(active, { height: h0 }, { height: h1, duration: .9, ease: 'expo.out', clearProps: 'height' }); }
  // "view all" button
  // "view more": next page of 9 (or whatever is left); once everything is out it collapses back
  const left = matching.length - Math.min(limit, matching.length), done = left <= 0;
  arcMore.hidden = matching.length <= ARC_PAGE;
  if (!arcMore.hidden) {
    $('.more-txt', moreBtn).textContent = done ? UI[LANG].less : UI[LANG].more;
    $('.more-n', moreBtn).textContent = done ? '' : `+${pad2(Math.min(ARC_PAGE, left))}`;
    moreBtn.classList.toggle('open', done);
  }
  if (state) {
    Flip.from(state, {
      duration: .9, ease: 'expo.out', absolute: true, scale: false, stagger: .025,
      onEnter: els => gsap.fromTo(els, { opacity: 0, y: 46, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .95, ease: 'expo.out', stagger: .07, clearProps: 'transform' }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: .96, y: -10, duration: .38, ease: 'power2.in' }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  } else requestAnimationFrame(() => ScrollTrigger.refresh());
}
function moveIndicator() {
  const on = $('.arc-view.on'), ind = $('.arc-ind');
  if (!on || !ind) return;
  ind.style.width = on.offsetWidth + 'px';
  ind.style.transform = `translateX(${on.offsetLeft}px)`;
}
arcFilters.addEventListener('click', e => {
  const b = e.target.closest('.arc-chip'); if (!b || b.dataset.f === arcState.filter) return;
  const r = b.getBoundingClientRect();
  const real = e.detail > 0 && (e.clientX || e.clientY) && e.clientX >= r.left && e.clientX <= r.right;   // keyboard / synthetic clicks → grow from centre
  b.style.setProperty('--cx', real ? `${e.clientX - r.left}px` : '50%'); b.style.setProperty('--cy', real ? `${e.clientY - r.top}px` : '50%');
  $$('.arc-chip', arcFilters).forEach(c => { const on = c === b; c.classList.toggle('on', on); c.setAttribute('aria-selected', on); });
  arcState.filter = b.dataset.f; arcState.page = 1;
  applyArchive(true);
});
$$('.arc-view').forEach(b => b.addEventListener('click', () => {
  const v = b.dataset.view; if (v === arcState.view) return;
  $$('.arc-view').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
  moveIndicator();
  preview.classList.remove('on');
  const outEl = v === 'grid' ? $('.arc-list') : arcGrid, inEl = v === 'grid' ? arcGrid : $('.arc-list');
  const inItems = () => [...(v === 'grid' ? arcGrid : indexList).children].filter(el => !el.classList.contains('is-off'));
  if (REDUCED) { arcState.view = v; archive.classList.toggle('is-grid', v === 'grid'); applyArchive(false); return; }
  let h0 = 0;
  gsap.timeline()
    .to(outEl, { opacity: 0, y: -18, duration: .38, ease: 'power2.in' })
    .add(() => {
      h0 = archive.offsetHeight;
      arcState.view = v; archive.classList.toggle('is-grid', v === 'grid'); gsap.set(outEl, { clearProps: 'opacity,transform' }); applyArchive(false);
      const h1 = archive.offsetHeight;
      if (h1 !== h0) gsap.fromTo(archive, { height: h0 }, { height: h1, duration: 1, ease: 'expo.out', clearProps: 'height' });
    })
    .fromTo(inEl, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'none' })
    .fromTo(() => inItems(), { opacity: 0, y: 48, clipPath: 'inset(0% 0% 100% 0%)' }, { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'clipPath,transform' }, '<');
}));
moreBtn.addEventListener('click', () => {
  const collapse = moreBtn.classList.contains('open');
  arcState.page = collapse ? 1 : arcState.page + 1;
  applyArchive(true);
  if (collapse) goTo(archive);
});

/* sticky filter bar: tucks under the nav when the nav is showing, to the very top when it hides */
(function stickyBar() {
  const bar = $('.arc-bar');
  const upd = () => {
    const navOn = !nav.classList.contains('hidden');
    bar.style.setProperty('--arc-top', (navOn ? nav.offsetHeight : 0) + 'px');
    const r = bar.getBoundingClientRect(), top = parseFloat(getComputedStyle(bar).top) || 0;
    bar.classList.toggle('stuck', r.top <= top + .5 && archive.getBoundingClientRect().bottom > r.bottom + 40);
  };
  if (lenis) lenis.on('scroll', upd); addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd);
  new MutationObserver(upd).observe(nav, { attributes: true, attributeFilter: ['class'] });
  upd();
})();
addEventListener('resize', moveIndicator);
requestAnimationFrame(moveIndicator);
if (document.fonts) document.fonts.ready.then(moveIndicator);

/* ---------- Site background: React Bits <PatternWaves> (edition "signal-fx2") ---------- */
const bgWaves = (() => {
  const host = $('.bg-waves');
  if (root.dataset.bg !== 'waves' || !host || !window.PatternWaves) { if (host) host.remove(); return null; }
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim() || '#0b0b0a';
  return window.PatternWaves.mount(host, { preset: 'silk', color: '#ffffff', backgroundColor: bg, fade: 'edges', interactive: FINE, cursorSize: 50, cursorStrength: .5,
    light: 6, shine: .35, contrast: .75, scale: 1.2, opacity: .55 });
})();
const bgPause = on => { if (bgWaves) bgWaves.set({ paused: on }); };

/* ---------- Case study overlay ----------
   Opens as a panel that wipes up from the bottom over a dimmed page (rounded top edge → full screen),
   the title rises in letter by letter and the cover unfolds. Inside, a second Lenis gives the long read
   the same smooth scroll as the page; every image frame zooms in as it reaches the middle of the screen
   and eases back out as it leaves. Prev / next sit left of Close (outline vs. filled, kept apart). */
const caseEl = $('.case'), casePanel = $('.case-panel'), caseScroll = $('.case-scroll'), caseContent = $('.case-content');
const CS = {
  en: { ov: 'Overview', res: 'Results', ch: 'Challenge', so: 'Solution', gal: 'Selected screens', next: 'Next project', prev: 'Previous', idx: 'Case' },
  zh: { ov: '项目概述', res: '项目成果', ch: '挑战', so: '解决方案', gal: '界面精选', next: '下一个项目', prev: '上一个项目', idx: '案例' },
};
let caseIdx = 0, caseOpen = false, caseBusy = false, caseST = [], caseLenis = null;
const N = () => PROJECTS.length;
const wrapI = i => (i + N()) % N();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const splitChars = s => String(s).split(' ').map(w => { // latin words never break mid-word; CJK may wrap between characters
  const chars = [...w].map(c => `<span class="cs-ch"><span>${esc(c)}</span></span>`).join('');
  return /[\u3000-\u9fff]/.test(w) ? chars : `<span class="cs-w">${chars}</span>`;
}).join('<span class="cs-sp"> </span>');
if (!REDUCED && window.Lenis) {
  caseLenis = new Lenis({ wrapper: caseScroll, content: caseContent, duration: 1.15, easing: x => Math.min(1, 1.001 - Math.pow(2, -10 * x)), smoothWheel: true });
  caseLenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => { if (caseOpen) caseLenis.raf(time * 1000); });
  caseLenis.stop();
}
function caseMarkup(i) {
  const p = PROJECTS[i], s = CS[LANG], nx = PROJECTS[wrapI(i + 1)];
  const media = (src, cls = '') => `<figure class="cs-media ${cls}"><div class="cs-zoom"><img src="${src}" alt="${esc(t(p.name))}" loading="lazy" decoding="async"></div></figure>`;
  const meta = [[UI[LANG].role, t(p.role)], [UI[LANG].client, t(p.client)], [p.platformLabel ? t(p.platformLabel) : UI[LANG].platform, t(p.platform)], [UI[LANG].year, t(p.year)]];
  return `
  <section class="cs-hero">
    <div class="cs-kicker mono"><i></i><span>${esc(t(p.year))}</span><span class="cs-tags">${p.tags.map(esc).join('<b>·</b>')}</span></div>
    <h2 class="case-title">${splitChars(t(p.name))}</h2>
    <p class="cs-lede">${esc(t(p.cat))}</p>
    <dl class="cs-meta">${meta.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>
  <figure class="cs-media cs-cover"><div class="cs-zoom"><img src="assets/img/${p.id}.webp" alt="${esc(t(p.name))}" decoding="async"></div></figure>
  <!-- 详情页封面的循环视频（缓慢放大缩小）暂时关闭，恢复时用这一行替换上面的 img：
  <video muted loop playsinline preload="auto" poster="assets/img/${p.id}.webp" src="assets/video/${p.id}.mp4"></video> -->
  <section class="cs-row cs-ov"><span class="cs-label mono">${s.ov}</span><p class="cs-desc">${esc(t(p.desc))}</p></section>
  ${p.results && p.results.length ? `<section class="cs-results">${p.results.map(([n, l]) => `<div><b>${esc(t(n))}</b><span>${esc(t(l))}</span></div>`).join('')}</section>` : ''}
  ${p.layout ? p.layout.map(b => caseBlock(b, p, media)).join('') : `
  <div class="cs-gal">
    ${media(p.shots[0], 'is-full')}
    <div class="cs-pair">${media(p.shots[1])}${media(p.shots[2])}</div>
  </div>
  <section class="cs-row cs-cs">
    <div><span class="cs-label mono">${s.ch}</span><p>${esc(t(p.challenge || ''))}</p></div>
    <div><span class="cs-label mono">${s.so}</span><p>${esc(t(p.solution || ''))}</p></div>
  </section>
  <div class="cs-gal">${media(p.shots[3], 'is-full')}</div>`}
  <button class="cs-next" data-cursor="hide">
    <span class="mono cs-next-k">${s.next} <em>${pad2(wrapI(i + 1) + 1)} / ${pad2(N())}</em></span>
    <span class="cs-next-t">${esc(t(nx.name))}</span>
    <span class="cs-next-thumb"><img src="assets/img/${nx.id}.webp" alt="" loading="lazy"></span>
    <span class="cs-next-arr" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
  </button>`;
}
/* ✎ focus:'x% y%' on a project = the point of its cover that must stay in view when a wide card crops it
   (also the centre of the hover zoom). Default '50% 50%'. e.g. '0% 0%' keeps a top-left title visible.     */
/* ✎ LAYOUT BLOCKS — a project may list its own case-study layout in `layout` (otherwise the default
   gallery above is used). Images live in assets/img/shots/. Block types:
   {t:'full', src, ratio:'16/9'}           one wide image (ratio optional, e.g. '21/9', '2/1')
   {t:'pair', srcs:[a,b], ratio:'4/3'}     two side by side          {t:'trio', srcs:[a,b,c], ratio}
   {t:'natural', src}                      full width, natural height (no crop, no zoom)
   {t:'board', tiles:[...]}                a long portfolio board, stacked tiles (assets/img/boards/)
   {t:'text', label, body}                 section label + paragraph
   {t:'features', label, items:[[title, desc], …]}   numbered feature list
   {t:'chapter', n:'01', title, body}      large chapter heading                                   */
function caseBlock(b, p, media) {
  const S = src => src.includes('/') ? src : `assets/img/shots/${src}`;
  const r = (cls, ratio) => ratio ? ` style="aspect-ratio:${ratio}"` : '';
  const fig = (src, cls = '', ratio) => media(S(src), cls).replace('<figure class', `<figure${r(cls, ratio)} class`);
  switch (b.t) {
    case 'full': return `<div class="cs-gal">${fig(b.src, 'is-full', b.ratio || '16/9')}</div>`;
    case 'pair': return `<div class="cs-gal"><div class="cs-pair">${b.srcs.map(x => fig(x, '', b.ratio || '4/3')).join('')}</div></div>`;
    case 'trio': return `<div class="cs-gal"><div class="cs-pair cs-trio">${b.srcs.map(x => fig(x, '', b.ratio)).join('')}</div></div>`;
    case 'natural': return `<div class="cs-gal"><figure class="cs-media is-natural"><div class="cs-zoom"><img src="${S(b.src)}" alt="${esc(t(p.name))}"${b.h ? ` width="2400" height="${b.h}"` : ''} loading="lazy" decoding="async"></div></figure></div>`;
    case 'board': return `<div class="cs-gal cs-gal-board"><figure class="cs-media is-board">${b.tiles.map(([f, h]) => `<img src="assets/img/boards/${f}" alt="${esc(t(p.name))}" width="2400" height="${h}" loading="lazy" decoding="async">`).join('')}</figure></div>`;
    case 'text': return `<section class="cs-row cs-ov"><span class="cs-label mono">${esc(t(b.label))}</span><p class="cs-txt">${esc(t(b.body))}</p></section>`;
    case 'features': return `<section class="cs-row cs-feat"><span class="cs-label mono">${esc(t(b.label))}</span><ol>${b.items.map(([h, d], k) => `<li><em class="mono">${pad2(k + 1)}</em><b>${esc(t(h))}</b><p>${esc(t(d))}</p></li>`).join('')}</ol></section>`;
    case 'chapter': return `<section class="cs-row cs-chap"><span class="mono cs-chap-n">${esc(b.n)}</span><h3>${esc(t(b.title))}</h3>${b.body ? `<p>${esc(t(b.body))}</p>` : ''}</section>`;
  }
  return '';
}
function caseBar(i) {
  $('.cb-n').textContent = pad2(i + 1); $('.cb-t').textContent = pad2(N());
  [['.cb-prev', wrapI(i - 1)], ['.cb-next', wrapI(i + 1)]].forEach(([sel, k]) => {
    const pk = $(`${sel} .cb-peek`); $('img', pk).src = `assets/img/${PROJECTS[k].id}.webp`; $('b', pk).textContent = t(PROJECTS[k].name);
  });
}
function caseMotion() {
  caseST.forEach(s => s.kill()); caseST = [];
  if (REDUCED) return;
  $$('.cs-media', caseContent).forEach(fig => {
    if (fig.matches('.is-board, .is-natural')) { // long / uncropped images: only the frame unfolds, no zoom
      const tw = gsap.fromTo(fig, { clipPath: 'inset(4% 4% 0% 4% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'power2.out', scrollTrigger: { trigger: fig, scroller: caseScroll, start: 'top 98%', end: 'top 50%', scrub: .8 } });
      caseST.push(tw.scrollTrigger); return;
    }
    const cover = fig.classList.contains('cs-cover');
    /* 图片在框内随滚动放大/缩小——暂时关闭（需要时取消注释即可恢复）
    const z = $('.cs-zoom', fig);
    const tl = gsap.timeline({ scrollTrigger: { trigger: fig, scroller: caseScroll, start: 'top bottom', end: 'bottom top', scrub: 1.1 } });
    tl.fromTo(z, { scale: cover ? 1.06 : 1, yPercent: -3 }, { scale: 1.14, yPercent: 0, ease: 'sine.out', duration: .5 })
      .to(z, { scale: 1.02, yPercent: 3, ease: 'sine.in', duration: .5 });
    caseST.push(tl.scrollTrigger);
    */
    if (!cover) { // the frame unfolds as it arrives
      const tw = gsap.fromTo(fig, { clipPath: 'inset(9% 5% 0% 5% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'power2.out', scrollTrigger: { trigger: fig, scroller: caseScroll, start: 'top 98%', end: 'top 55%', scrub: .8 } });
      caseST.push(tw.scrollTrigger);
    }
  });
  $$('.cs-row, .cs-results, .cs-next, .cs-feat ol', caseContent).forEach(el => {
    const tw = gsap.from(el.children, { y: 50, opacity: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: el, scroller: caseScroll, start: 'top 88%', once: true } });
    caseST.push(tw.scrollTrigger);
  });
  ScrollTrigger.refresh();
}
function caseIntro(delay = 0) {
  if (REDUCED) return;
  const tl = gsap.timeline({ delay });
  tl.fromTo($$('.case-title .cs-ch > span', caseContent), { yPercent: 110, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.2, stagger: .028, ease: 'expo.out' })
    .fromTo($$('.cs-kicker, .cs-lede, .cs-meta > div', caseContent), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: .06, ease: 'expo.out' }, .12)
    .fromTo($('.cs-cover', caseContent), { clipPath: 'inset(26% 9% 0% 9% round 28px)', y: 60 }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, duration: 1.5, ease: 'expo.out' }, .2);
  return tl;
}
function fillCase(i, intro = true) {
  caseIdx = wrapI(i);
  caseContent.innerHTML = caseMarkup(caseIdx);
  caseBar(caseIdx);
  if (caseLenis) caseLenis.scrollTo(0, { immediate: true, force: true }); caseScroll.scrollTop = 0;
  const v = $('.cs-cover video', caseContent); if (v) v.play().catch(() => {});
  $('.cs-next', caseContent).addEventListener('click', () => goCase(1));
  if (FINE) $('.cs-next', caseContent).addEventListener('pointermove', e => {
    const b = e.currentTarget.getBoundingClientRect(), th = $('.cs-next-thumb', e.currentTarget);
    gsap.to(th, { x: e.clientX - b.left, y: e.clientY - b.top, duration: .6, ease: 'power3.out' });
  });
  requestAnimationFrame(caseMotion);
  if (intro) caseIntro(.05);
}
function openCase(i, e) {
  if (caseOpen) return;
  caseOpen = true; cursor.classList.remove('is-view');
  fillCase(i, false);
  caseEl.classList.add('open'); caseEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('case-open');
  if (lenis) lenis.stop(); if (caseLenis) caseLenis.start(); bgPause(true);
  if (REDUCED) { gsap.set(casePanel, { clipPath: 'none' }); gsap.set('.case-bg', { opacity: .7 }); return; }
  gsap.timeline()
    .fromTo('.case-bg', { opacity: 0 }, { opacity: .72, duration: .7, ease: 'power2.out' }, 0)
    .fromTo(casePanel, { clipPath: 'inset(100% 0% 0% 0% round 36px 36px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', duration: 1.05, ease: 'expo.inOut' }, 0)
    .fromTo('.case-bar > *', { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .08, ease: 'expo.out' }, .6)
    .add(caseIntro(), .5);
}
function closeCase() {
  if (!caseOpen || caseBusy) return;
  caseBusy = true;
  const done = () => {
    caseOpen = false; caseBusy = false;
    caseEl.classList.remove('open'); caseEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('case-open');
    const v = $('.cs-cover video', caseContent); if (v) v.pause();
    caseST.forEach(s => s.kill()); caseST = [];
    if (caseLenis) caseLenis.stop(); if (lenis) lenis.start(); bgPause(false);
  };
  if (REDUCED) return done();
  gsap.timeline({ onComplete: done })
    .to('.case-bar > *', { y: -16, opacity: 0, duration: .35, stagger: .04, ease: 'power2.in' }, 0)
    .to(casePanel, { clipPath: 'inset(100% 0% 0% 0% round 36px 36px 0 0)', duration: .9, ease: 'expo.inOut' }, .05)
    .to('.case-bg', { opacity: 0, duration: .6, ease: 'power2.inOut' }, .35)
    .set('.case-bar > *', { clearProps: 'all' });
}
// switch project in place: the page slides out the way you're going, the next one rises in
function goCase(dir) {
  if (!caseOpen || caseBusy) return;
  caseBusy = true; caseEl.classList.add('is-busy');
  const to = wrapI(caseIdx + dir);
  if (REDUCED) { fillCase(to, false); caseBusy = false; return; }
  const w = $('.case-wipe') || casePanel.appendChild(Object.assign(document.createElement('div'), { className: 'case-wipe' }));
  w.innerHTML = `<span class="mono">${pad2(to + 1)} / ${pad2(N())}</span><b>${esc(t(PROJECTS[to].name))}</b>`;
  const from = dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', out = dir > 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)';
  gsap.timeline({ onComplete: () => { caseBusy = false; caseEl.classList.remove('is-busy'); } })
    .to(caseContent, { y: dir > 0 ? -80 : 80, opacity: .3, duration: .6, ease: 'power3.in' }, 0)
    .fromTo(w, { clipPath: from, visibility: 'visible' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .7, ease: 'expo.inOut' }, .05)
    .fromTo($$('span, b', w), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06, ease: 'expo.out' }, .4)
    .add(() => { gsap.set(caseContent, { y: 0, opacity: 1 }); fillCase(to, false); }, .85)
    .to(w, { clipPath: out, duration: .8, ease: 'expo.inOut' }, 1.05)
    .add(() => caseIntro(), 1.2)
    .set(w, { visibility: 'hidden' });
}
$('.cb-close').addEventListener('click', closeCase);
$('.cb-prev').addEventListener('click', () => goCase(-1));
$('.cb-next').addEventListener('click', () => goCase(1));
$('.case-bg').addEventListener('click', closeCase);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCase(); closeMenu(); }
  if (caseOpen && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('input,textarea')) { e.preventDefault(); goCase(e.key === 'ArrowRight' ? 1 : -1); }
});
window.__caseRelang = () => { if (caseOpen) fillCase(caseIdx, false); };
// the bar picks up a frosted strip once the page scrolls under it
caseScroll.addEventListener('scroll', () => caseEl.classList.toggle('is-scrolled', caseScroll.scrollTop > 40), { passive: true });

/* ---------- Counters ---------- */
$$('.count').forEach(c => {
  ScrollTrigger.create({ trigger: c, start: 'top 88%', once: true, onEnter: () => {
    const o = { v: 0 }, to = +c.dataset.to;
    gsap.to(o, { v: to, duration: 2.2, ease: 'expo.out', onUpdate: () => c.textContent = to >= 1000 ? Math.round(o.v).toLocaleString('en-US') : String(Math.round(o.v)).padStart(2, '0') });
  } });
});

/* ---------- Portrait tilt & spotlight cards ---------- */
if (FINE) {
  $$('[data-tilt]').forEach(el => {
    const inner = el.firstElementChild;
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; inner.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 14}deg)`; });
    el.addEventListener('pointerleave', () => inner.style.transform = '');
  });
  $$('[data-spot]').forEach(el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`); }));
}

/* ---------- Parallax bits ---------- */
if (!REDUCED) {
  gsap.to('.hero-inner', { yPercent: 18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // portrait: drifts with the scroll and breathes — zooms in as it reaches the middle of the screen, eases back out as it leaves
  if ($('.pt-photo')) gsap.timeline({ scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: 1.2 } })
    .fromTo('.pt-photo', { yPercent: -4, scale: 1.0 }, { yPercent: 0, scale: 1.12, ease: 'sine.out', duration: .5 })
    .to('.pt-photo', { yPercent: 4, scale: 1.03, ease: 'sine.in', duration: .5 });
  if ($('.pt-glyph')) gsap.fromTo('.pt-glyph', { yPercent: 10 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- Horizontal process ---------- */
const mm = gsap.matchMedia();
const PROC_ACC = root.dataset.process === 'accordion';
mm.add('(min-width: 821px)', () => {
  if (REDUCED || PROC_ACC) return;
  const track = $('.process-track');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth + parseFloat(getComputedStyle($('.process-pin')).paddingLeft) * 2);
  const tw = gsap.to(track, { x: () => -dist(), ease: 'none' });
  const pinEl = $('.process-pin');
  // short pin (Signal: height = content) is held in the middle of the screen; a full-height one from the top
  const st = ScrollTrigger.create({ trigger: pinEl, pin: pinEl, start: () => pinEl.offsetHeight < innerHeight * .92 ? 'center center' : 'top top', end: () => '+=' + dist(), scrub: 1, animation: tw, invalidateOnRefresh: true,
    onUpdate: s => { $('.proc-bar i').style.transform = `scaleX(${s.progress})`; } });
  return () => { st.kill(); tw.kill(); gsap.set(track, { x: 0 }); };
});

/* ---------- Process as an accordion gallery (edition "signal-accordion") ----------
   Vanilla port of React Bits <AccordionGallery> (defaultIndex 2 · expandRatio .52 · trigger hover · grayscale off ·
   duration .6 · power3.out · tilt 8 · parallax .5 · stagger .06). Collapsed panels show number + title; the open one
   reveals the description and tags. Phones: a vertical stack where the open panel grows in height. */
(function processAccordion() {
  if (!PROC_ACC) return;
  const track = $('.process-track'), steps = $$('.step', track), n = steps.length;
  const A = { index: 2, ratio: .52, trigger: 'hover', duration: .6, ease: 'power3.out', tilt: 0, parallax: .5, stagger: .06, gap: 22 };   // 平面方形对齐：不倾斜
  let active = clamp(A.index, 0, n - 1), tl = null;
  steps.forEach(st => {   // detail block: description + tags, height-collapsed when the panel is closed
    const body = document.createElement('div'); body.className = 'step-body';
    const inner = document.createElement('div'); inner.className = 'step-body-in';
    [$('p', st), $('ul', st)].forEach(el => el && inner.appendChild(el)); body.appendChild(inner); st.appendChild(body);
  });
  const mob = () => innerWidth <= 820;
  const mediaSize = () => { const usable = Math.max(track.clientWidth - A.gap * (n - 1), 120); return Math.max(140, usable * A.ratio * 1.22); };
  function apply(instant) {
    if (tl) tl.kill();
    const d = instant || REDUCED ? 0 : A.duration, ms = mediaSize(), m = mob();
    track.style.setProperty('--ag-media-size', m ? '100%' : ms + 'px');
    tl = gsap.timeline({ defaults: { duration: d, ease: A.ease } });
    const grow = A.ratio * (n - 1) / (1 - A.ratio);
    steps.forEach((st, i) => {
      const on = i === active, drift = clamp(active - i, -1.5, 1.5);
      st.classList.toggle('on', on); st.setAttribute('aria-expanded', on);
      if (m) tl.to(st, { flexGrow: 0, height: on ? 'auto' : 92, rotateY: 0 }, 0);
      else tl.to(st, { flexGrow: on ? grow : 1, height: '100%', rotateY: on ? 0 : (i < active ? A.tilt : -A.tilt) }, 0);
      tl.to($('.step-media', st), { xPercent: m ? 0 : -50, x: m || on ? 0 : drift * A.parallax * ms * .06 }, 0);
      const parts = $$('.step-body-in > *', st);
      if (on) tl.fromTo(parts, { opacity: 0, x: -14 }, { opacity: 1, x: 0, stagger: d ? A.stagger : 0, duration: d * .9 }, d * .25);
      else tl.to(parts, { opacity: 0, x: -14, duration: d * .6 }, 0);
    });
  }
  const go = i => { i = (i + n) % n; if (i === active) return; active = i; apply(false); };
  steps.forEach((st, i) => {
    if (A.trigger === 'hover') st.addEventListener('mouseenter', () => { if (!mob()) go(i); });
    st.addEventListener('click', () => go(i));
    st.addEventListener('focus', () => go(i));
    st.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); steps[(i + 1) % n].focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); steps[(i - 1 + n) % n].focus(); }
    });
  });
  apply(true);
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; apply(true); } });
})();

/* ---------- Module transitions (edition "signal-fx", html[data-fx=transitions]) ----------
   Every module's blocks wipe in from below as they arrive and sink back / fade as they leave, all scroll-scrubbed;
   nav jumps go through a curtain that names the destination. Sticky / pinned blocks are left untouched. */
let fxJump = null;
(function moduleTransitions() {
  if (!FX) return;
  const SKIP = '.archive, .lab-hud, .index-preview, .fx-curtain';
  const blocks = [];
  $$('main > section').forEach(sec => {
    if (sec.classList.contains('hero') || getComputedStyle(sec).display === 'none') return;
    let kids = [...sec.children];
    if (sec.classList.contains('process')) kids = [...$('.process-pin', sec).children].filter(k => !k.classList.contains('pin-spacer'));
    kids.filter(k => !k.matches(SKIP) && getComputedStyle(k).display !== 'none').forEach(k => blocks.push(k));
  });
  blocks.forEach(el => {
    const big = el.offsetHeight > innerHeight * .6, noScale = el.matches('.lab-stage');
    // enter: rise + an upward wipe (clip opens from the top edge down)
    gsap.fromTo(el, { y: big ? 70 : 90, clipPath: 'inset(22% -12% -12% -12% round 18px)' }, {
      y: 0, clipPath: 'inset(-12% -12% -12% -12% round 0px)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 100%', end: big ? 'top 55%' : 'top 66%', scrub: .9 } });
    // exit: sink back, shrink a touch and fade as the block leaves through the top
    gsap.fromTo(el, { opacity: 1, yPercent: 0, scale: 1 }, {
      opacity: .08, yPercent: big ? -3 : -10, scale: noScale ? 1 : .965, transformOrigin: '50% 0%', ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: el, start: big ? 'bottom 55%' : 'bottom 40%', end: 'bottom -4%', scrub: .9 } });
  });
  // nav jump curtain
  const cur = $('.fx-curtain'), ck = $('.fx-k', cur), ct = $('.fx-t', cur);
  let busy = false;
  fxJump = (tgt, a) => {
    if (busy) return; busy = true;
    const label = (a && (a.querySelector('span') || a).textContent.trim()) || '';
    const sec = tgt && tgt.closest ? tgt.closest('section') || tgt : null, num = sec && $('.sec-label span', sec);
    ck.textContent = num ? num.textContent : '(00)'; ct.textContent = tgt === 0 ? 'LIAO JIAWEI' : label;
    gsap.timeline({ onComplete: () => busy = false })
      .set(cur, { yPercent: 100, visibility: 'visible' })
      .to(cur, { yPercent: 0, duration: .7, ease: 'expo.inOut' })
      .fromTo([ck, ct], { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .06 }, '-=.25')
      .add(() => { if (lenis) lenis.scrollTo(tgt, { immediate: true, force: true }); else window.scrollTo(0, typeof tgt === 'number' ? tgt : tgt.getBoundingClientRect().top + scrollY); ScrollTrigger.update(); }, '+=.15')
      .to([ck, ct], { yPercent: -120, opacity: 0, duration: .45, ease: 'power2.in', stagger: .04 }, '+=.1')
      .to(cur, { yPercent: -100, duration: .8, ease: 'expo.inOut' }, '-=.2')
      .set(cur, { visibility: 'hidden' });
  };
})();

/* ---------- Footer fit ---------- */
function fitFooter() {
  const w = $('.ft-word'); const s = $('.split', w); if (!s) return;
  w.style.fontSize = '100px';
  const avail = w.clientWidth, cur = s.getBoundingClientRect().width || 1;
  w.style.fontSize = (100 * avail / cur * (FINE ? .982 : .995)) + 'px';  // a little slack for the hover widening
}
addEventListener('resize', () => { fitFooter(); proximity.collect(); });
fitFooter();

/* ---------- Proximity type (hero + contact titles), EN & ZH ----------
   Letters near the cursor get lighter and wider; neighbours are pushed aside by the
   width change. Chinese glyphs have no width axis, so they get a small sideways push. */
const proximity = (() => {
  let chars = [];
  const AX = {
    signal: { base: [800, 62], peak: [180, 87], fmt: ([g, w]) => `'wght' ${g.toFixed(1)}, 'wdth' ${w.toFixed(1)}` },
    aurora: { base: [500], peak: [200], fmt: ([g]) => `'wght' ${g.toFixed(1)}` },
    zh:     { base: [900], peak: [200], fmt: ([g]) => `'wght' ${g.toFixed(1)}` },
    // footer name spans the full width, so it trades weight for width and the line length barely moves
    foot:   { base: [800, 62], peak: [190, 78], fmt: ([g, w]) => `'wght' ${g.toFixed(1)}, 'wdth' ${w.toFixed(1)}` },
  };
  function collect() {
    $$('[data-proximity] .ch').forEach(el => { el.style.removeProperty('--fv'); el.style.translate = ''; });
    chars = FINE && !REDUCED ? $$('[data-proximity] .ch').map(el => ({ el, t: 0, lat: !!el.closest('[data-proximity="latin"]'), foot: !!el.closest('.ft-word') })) : [];
  }
  gsap.ticker.add(() => {
    if (!chars.length) return;
    const zhL = LANG === 'zh';
    const rad = Math.max(220, innerWidth * .2);
    const parents = new Map();
    for (const c of chars) {           // read phase (offsets ignore transforms → stable)
      const op = c.el.offsetParent; if (!op) { c.skip = true; continue; }
      let pr = parents.get(op); if (!pr) { pr = op.getBoundingClientRect(); parents.set(op, pr); }
      c.skip = pr.bottom < -300 || pr.top > innerHeight + 300;
      if (c.skip) continue;
      c.cx = pr.left + c.el.offsetLeft + c.el.offsetWidth / 2;
      c.cy = pr.top + c.el.offsetTop + c.el.offsetHeight / 2;
    }
    for (const c of chars) {           // write phase
      if (c.skip) continue;
      const zh = zhL && !c.lat, cfg = c.foot && THEME === 'signal' ? AX.foot : zh ? AX.zh : AX[THEME];
      const dx = c.cx - mouse.x, d = Math.hypot(dx, c.cy - mouse.y);
      const k = clamp(1 - d / rad, 0, 1), e = k * k * (3 - 2 * k);
      const nt = lerp(c.t, e, .12);
      if (nt < .002 && c.t < .002) { if (c.t !== 0) { c.t = 0; c.el.style.removeProperty('--fv'); c.el.style.translate = ''; } continue; }
      c.t = nt;
      c.el.style.setProperty('--fv', cfg.fmt(cfg.base.map((b, i) => lerp(b, cfg.peak[i], nt))));
      c.el.style.translate = zh ? `${(Math.sign(dx) * nt * .08).toFixed(3)}em 0` : '';
    }
  });
  return { collect };
})();

/* ---------- Hold to ignite ---------- */
(function hold() {
  const btn = $('.hold'), circ = $('.hold-prog'), heroEl = $('.hero');
  let holding = false, fired = false;
  const C = 289;
  const start = e => { if (e.cancelable) e.preventDefault(); holding = true; fired = false; btn.classList.add('is-holding'); document.body.classList.add('is-holding'); };
  const end = () => { holding = false; btn.classList.remove('is-holding'); document.body.classList.remove('is-holding'); };
  btn.addEventListener('pointerdown', start); addEventListener('pointerup', end); btn.addEventListener('pointerleave', end); addEventListener('pointercancel', end);
  // press & hold anywhere on the hero (the 3D shape, the centre, the lines…) — but not on links / buttons
  heroEl.addEventListener('pointerdown', e => {
    if (e.button > 0 || e.target.closest('a, button, .nav')) return;
    if (e.pointerType === 'mouse') start(e); else { holding = true; fired = false; btn.classList.add('is-holding'); }
  });
  heroEl.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') end(); });
  heroEl.addEventListener('contextmenu', e => { if (holding) e.preventDefault(); });
  btn.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') start(e); }); btn.addEventListener('keyup', end);
  gsap.ticker.add((tm, dt) => {
    const s = dt / 1000;
    HERO.hold = holding ? Math.min(1, HERO.hold + s / 1.5) : Math.max(0, HERO.hold - s * 1.6);
    if (HERO.hold >= 1 && !fired) { fired = true; HERO.blast = 1; holding = false; btn.classList.remove('is-holding'); window.dispatchEvent(new CustomEvent('hero:blast')); gsap.fromTo('.hero-title', { scale: 1.035 }, { scale: 1, duration: 1.4, ease: 'elastic.out(1,.35)' }); }
    HERO.blast = Math.max(0, HERO.blast - s * .7);
    circ.style.strokeDashoffset = C * (1 - HERO.hold);
    cursor.style.setProperty('--h', HERO.hold.toFixed(3));
  });
})();

/* ---------- Portrait: colour spotlight follows the cursor (B&W elsewhere) ---------- */
(function spotlight() {
  const host = $('.portrait'), col = $('.pt-color'); if (!host || !col) return;
  const st = { x: .5, y: .45, tx: .5, ty: .45, r: 0, tr: 0 };
  let on = false, raf = 0, auto = !FINE;
  const R = () => Math.max(150, host.offsetWidth * .4);
  const toLocal = (cx, cy) => { const b = col.getBoundingClientRect(); return [(cx - b.left) / b.width, (cy - b.top) / b.height]; };
  host.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; on = true; [st.x, st.y] = [st.tx, st.ty] = toLocal(e.clientX, e.clientY); st.tr = R(); run(); });
  host.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; [st.tx, st.ty] = toLocal(e.clientX, e.clientY); st.tr = R(); run(); });
  host.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; on = false; st.tr = 0; run(); });
  // touch screens: the light drifts slowly across the face while the portrait is on screen
  let inView = false;
  if (auto && !REDUCED) new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) run(); }).observe(host);
  function frame(now) {
    raf = 0;
    if (auto && inView) { const t = now / 1000; st.tx = .5 + Math.sin(t * .45) * .2; st.ty = .36 + Math.sin(t * .31 + 1) * .16; st.tr = R() * 1.1; }
    else if (auto) st.tr = 0;
    st.x = lerp(st.x, st.tx, .14); st.y = lerp(st.y, st.ty, .14); st.r = lerp(st.r, st.tr, on || auto ? .1 : .08);
    col.style.setProperty('--px', (st.x * 100).toFixed(2) + '%'); col.style.setProperty('--py', (st.y * 100).toFixed(2) + '%'); col.style.setProperty('--pr', st.r.toFixed(1) + 'px');
    if (Math.abs(st.r - st.tr) > .4 || Math.abs(st.x - st.tx) > .001 || Math.abs(st.y - st.ty) > .001 || (auto && inView)) run();
  }
  function run() { if (!raf) raf = requestAnimationFrame(frame); }
})();

/* ---------- Rise + lift (vanilla port of React Bits <SplitText effect="rise" hoverEffect="lift">) ----------
   chars · from {opacity:0, y:40} · 50ms stagger · 1.25s power3.out · once in view (top 90% −100px)
   hover: every char is a spring (stiffness 180, damping 19); chars within 1.15em of the pointer lift up to .2em */
const rise = (() => {
  const groups = $$('.about-lockup');
  let played = new Set(), sts = [];
  const CFG = { y: 40, stagger: .05, duration: 1.25, ease: 'power3.out', gaps: [0, .22, .62] };
  function play(g, instant) {
    const parts = $$('.rise', g);
    if (REDUCED || instant) { parts.forEach(p => gsap.set($$('.ch', p), { opacity: 1, y: 0 })); g.classList.add('in'); return; }
    const tl = gsap.timeline();
    parts.forEach((p, i) => tl.to($$('.ch', p), { opacity: 1, y: 0, duration: CFG.duration, ease: CFG.ease, stagger: CFG.stagger, overwrite: true }, CFG.gaps[i] ?? i * .3));
    tl.add(() => g.classList.add('in'), .35);
  }
  function prep() {
    sts.forEach(s => s.kill()); sts = [];
    groups.forEach(g => {
      g.classList.remove('in');
      $$('.rise', g).forEach(p => { p._em = parseFloat(getComputedStyle(p).fontSize) || 16; $$('.ch', p).forEach(c => { c._ly = 0; c._lv = 0; c.style.translate = ''; }); });
      if (REDUCED) return play(g, true);
      gsap.set($$('.rise .ch', g), { opacity: 0, y: CFG.y });
      if (played.has(g)) { requestAnimationFrame(() => play(g)); return; }   // language switch: rise again
      sts.push(ScrollTrigger.create({ trigger: g, start: 'top 90%-=100px', once: true, onEnter: () => { played.add(g); play(g); } }));
    });
    lift.collect();
  }
  // ---- hover lift ----
  const lift = (() => {
    let chars = [], active = false, px = -1e4, py = -1e4, last = 0;
    groups.forEach(g => {
      g.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; wake(); });
      g.addEventListener('pointerleave', () => { px = py = -1e4; wake(); });
    });
    function collect() { chars = FINE && !REDUCED ? $$('.about-lockup .rise .ch').map(el => ({ el, em: el.closest('.rise')._em })) : []; }
    function wake() { if (!active && chars.length) { active = true; last = performance.now(); requestAnimationFrame(step); } }
    function step(now) {
      const dt = Math.min(1 / 30, (now - last) / 1000) || 1 / 60; last = now;
      let moving = false;
      for (const c of chars) {
        const b = c.el.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2 - c.el._ly;
        const R = c.em * 1.15, d = Math.hypot(cx - px, cy - py), k = Math.max(0, 1 - d / R);
        const target = -c.em * .2 * k * k * (3 - 2 * k);
        c.el._lv += (180 * (target - c.el._ly) - 19 * c.el._lv) * dt;
        c.el._ly += c.el._lv * dt;
        if (Math.abs(c.el._ly) < .01 && Math.abs(c.el._lv) < .01 && target === 0) { if (c.el._ly !== 0) { c.el._ly = 0; c.el.style.translate = ''; } continue; }
        moving = true; c.el.style.translate = `0 ${c.el._ly.toFixed(2)}px`;
      }
      if (moving || px > -1e3) requestAnimationFrame(step); else active = false;
    }
    return { collect };
  })();
  return { prep };
})();

/* ---------- Visual Lab: infinite, draggable canvas with inertia + lightbox ---------- */
const lab = (() => {
  // ✎ Visual Lab works — files live in assets/lab/<id>.<ext>; add `href` to make a work clickable in the viewer
  const LAB = [
    // ── row 1 (top) ──
    { id: 'v2-34', ext: 'webp', a: 1173 / 1800, t: { en: 'Ember Gaze', zh: '烬眸' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-33', ext: 'webp', a: 1048 / 1426, t: { en: 'Plum Blossom Lady', zh: '梅影' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-18', ext: 'webp', a: 1116 / 1626, t: { en: 'Gold Cream', zh: '金颜霜' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-13', ext: 'webp', a: 2302 / 1626, t: { en: 'Tiger', zh: '猛虎' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-09', ext: 'webp', a: 1208 / 1626, t: { en: 'Jade Rabbit', zh: '玉兔' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-12', ext: 'webp', a: 1214 / 1626, t: { en: 'Sanxingdui Gate', zh: '三星堆' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-17', ext: 'webp', a: 1116 / 1626, t: { en: 'Serum Still Life', zh: '精华 · 产品渲染' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-28', ext: 'webp', a: 1800 / 1013, t: { en: 'Adventure Bike Poster', zh: '越野机车 · 海报' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-26', ext: 'webp', a: 1350 / 1800, t: { en: 'Kart Bear', zh: '赛车熊' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-06', ext: 'webp', a: 1454 / 1626, t: { en: 'Guan Yu', zh: '关公' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-19', ext: 'webp', a: 2332 / 1626, t: { en: 'Ink Shadow', zh: '墨影' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-32', ext: 'webp', a: 1208 / 1800, t: { en: 'Celestial Swordswoman', zh: '仙侠 · 角色设定' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-02', ext: 'webp', a: 1114 / 1626, t: { en: 'Jade Robe', zh: '翠衣' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-20', ext: 'webp', a: 1424 / 1800, t: { en: 'Bamboo Gale', zh: '竹风' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-01', ext: 'webp', a: 768 / 1024, t: { en: 'Lone Figure', zh: '草坡孤影' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-24', ext: 'webp', a: 1800 / 1248, t: { en: 'Star Port', zh: '星港' }, tools: ['AIGC'], y: '2026' },
    // ── row 2 (bottom) ──
    { id: 'v2-07', ext: 'webp', a: 1116 / 1626, t: { en: 'Azure Phoenix', zh: '青鸾' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-21', ext: 'webp', a: 1056 / 1584, t: { en: 'Shan Yue Tea Packaging', zh: '山月茶礼 · 包装' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-05', ext: 'webp', a: 1372 / 1626, t: { en: 'Heavenly King', zh: '天王' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-10', ext: 'webp', a: 1454 / 1626, t: { en: 'Camera Still Life', zh: '相机 · 产品渲染' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-23', ext: 'webp', a: 1200 / 1800, t: { en: 'Lotus Scroll', zh: '荷塘卷' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-11', ext: 'webp', a: 1664 / 1626, t: { en: 'The Monkey King', zh: '齐天' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-25', ext: 'webp', a: 1200 / 1800, t: { en: 'Oriental Echoes', zh: '东方回响' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-03', ext: 'webp', a: 1092 / 1626, t: { en: 'Chrome Gaze', zh: '机械之瞳' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-04', ext: 'webp', a: 1116 / 1626, t: { en: 'Obsidian Lady', zh: '玄衣' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-27', ext: 'webp', a: 1344 / 1800, t: { en: 'Forest Shop', zh: '林间小铺' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-16', ext: 'webp', a: 1116 / 1626, t: { en: 'Warframe', zh: '战甲' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-22', ext: 'webp', a: 1800 / 1013, t: { en: 'Lotus Poster', zh: '荷 · 海报' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-08', ext: 'webp', a: 1116 / 1626, t: { en: 'Toy Girl', zh: '潮玩女孩' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-30', ext: 'webp', a: 1800 / 1008, t: { en: 'Mountain Temple', zh: '山寺云瀑' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-14', ext: 'webp', a: 1100 / 1626, t: { en: 'The Veil', zh: '面纱' }, tools: ['AIGC'], y: '2026' },
    { id: 'v2-31', ext: 'webp', a: 1024 / 1536, t: { en: 'Horned Kid', zh: '犄角少年' }, tools: ['AIGC'], y: '2026' },
  ];
  // wall rows: LAB is split into G.rows equal runs in the order above (row 1 = first half …);
  // LAB_FIRST = the piece that sits at the left of each row on the first screen
  const LAB_FIRST = ['v2-09', 'v2-23'], LAB_FIRST_X = [.14, .05];
  const stage = $('.lab-stage'), canvas = $('#labCanvas'), lb = $('#labLb');
  // 上线1：「视觉探索」图片墙预加载。这块离视口还有约 1.5 屏时，一次性预载所有作品图，并把已渲染的图改为立即加载，
  // 避免倾斜/超宽的图片墙里上排因懒加载判定较晚而比下排慢出现。
  if (stage && 'IntersectionObserver' in window) {
    const labIO = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      labIO.disconnect();
      $$('img', stage).forEach(img => { img.loading = 'eager'; });
      $$('.lb-item img[data-src]').forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
      LAB.forEach(L => { const im = new Image(); im.decoding = 'async'; im.src = `assets/lab/${L.id}.${L.ext || 'webp'}`; });
    }, { rootMargin: '150% 0px 150% 0px' });
    labIO.observe(stage);
  }
  // counts follow the data; a stride coprime with the number of works keeps rows/columns free of near repeats
  $$('.work-count').forEach(e => e.textContent = `(${pad2(PROJECTS.length)})`);
  $$('.lab-count').forEach(e => e.textContent = `(${pad2(LAB.length)})`); $$('.lh-n').forEach(e => e.textContent = LAB.length);
  const gcd = (x, y) => y ? gcd(y, x % y) : x, STRIDE = [7, 11, 13, 5, 3, 1].find(v => gcd(v, LAB.length) === 1);
  if (!stage) return { lang() {} };
  /* 3D drift wall — a vanilla port of React Bits <DriftWall>, with the user's config:
     columns 7 · tile 240×160 · gap 26 · tilt 0 · turn 0 · perspective 1200 · depth 120 · speed 42 · direction down ·
     variance .2 · parallax 1.1 · lift 72 · fade .4 · dim 1 · overlay #000 · radius 11 · pauseOnHover.
     Responsive: every size is designed at a 1440px-wide stage and scales with the stage width (column count tops up
     so the wall always fills the screen). Extra: page scroll makes the columns surge and the wall pitch / zoom; the
     hover pause only applies while the page is not being scrolled. */
  const C = { columns: 7, tileW: 240, tileH: 160, gap: 26, radius: 11, tilt: 0, turn: 0, depth: 120, speed: 42, dir: 'down',
              variance: .2, parallax: 1.1, lift: 72, fade: .4, dim: 1, overlay: '#000000', pauseOnHover: false /* keep drifting; only the hovered column holds still */, scroll: .32 };
  const frac = x => x - Math.floor(x), wrap = (v, m) => ((v % m) + m) % m;
  let cols = [], tw = 0, th = 0, gap = 0, visible = false, raf = 0, hoverCol = -1, active = null, last = 0, inWall = false, lastScrollT = 0, mx = -1, my = -1;
  const pt = { x: 0, y: 0, tx: 0, ty: 0 }, sc = { y: scrollY, v: 0 };
  const touch = !FINE; if (touch) stage.classList.add('is-touch');

  /* ---- GridMotion layout (edition "signal-gridmotion", html[data-lab=gridmotion]) — vanilla port of React Bits
     <GridMotion> with: rows 4 · aspectRatio 1.6 · gap 16 · radius 14 · angle 0 · tilt 0 · speed 24 · alternate ·
     parallax .5 · spotlight .6 · dim 0 · fade .5 · grayscale off. Extra: page scroll speeds the rows up. */
  const GM = root.dataset.lab === 'gridmotion';
  const G = { rows: 4, aspect: 16 / 9, gap: 27 /* 16 × 1.7 */, radius: 14, angle: 0, tilt: 0, speed: 24, dir: 'alternate', parallax: .5, spotlight: .6, dim: 0, fade: .5, grayscale: false, scroll: .22 };
  // Lab v2 (edition "signal-fx2"): content width like the nav bar, no edge fade, 2 rows, gap −50 %, cards 150 % taller
  const V2 = root.dataset.labv === '2';
  if (V2) Object.assign(G, { rows: 2, gap: 13.5, fade: 0 });
  const v2TileH = () => {   // the v1 card height at this viewport (4 rows in a 115vh stage) × 1.5
    const mob = innerWidth <= 820, h = mob ? clamp(innerHeight * .92, 560, 860) : clamp(innerHeight * 1.15, 670, 1300);
    return 1.5 * (1.12 * h - 27 * 3) / 4;
  };
  const gm = { rows: [], tileW: 0, tileH: 0, step: 0, period: 0, planeW: 0, planeH: 0, D: 1 };
  function gmMask() {
    const ramp = (dir, zone) => { const a = [], b = []; for (let i = 0; i <= 12; i++) { const t = i / 12, v = t * t * t * (t * (6 * t - 15) + 10); a.push(`rgba(0,0,0,${v.toFixed(3)}) ${(t * zone).toFixed(2)}%`); b.unshift(`rgba(0,0,0,${v.toFixed(3)}) ${(100 - t * zone).toFixed(2)}%`); } return `linear-gradient(${dir},${a.join(',')},${b.join(',')})`; };
    const m = G.fade > 0 ? `${ramp('to right', G.fade * 34)},${ramp('to bottom', G.fade * 44)}` : 'none';
    stage.style.webkitMaskImage = m; stage.style.maskImage = m; stage.style.webkitMaskComposite = 'source-in'; stage.style.maskComposite = 'intersect';
  }
  function layoutGM() {
    stage.classList.add('is-gm');
    if (V2) stage.style.height = (G.rows * v2TileH() + (G.rows - 1) * G.gap).toFixed(1) + 'px';
    const W = stage.clientWidth, H = stage.clientHeight, th_ = Math.abs(G.angle) * Math.PI / 180, tau = clamp(G.tilt, 0, 75) * Math.PI / 180;
    gm.planeH = V2 ? H : 1.12 * (W * Math.sin(th_) + H * Math.cos(th_)) / Math.cos(tau);
    gm.planeW = 1.12 * (W * Math.cos(th_) + H * Math.sin(th_)) * (1 + .9 * Math.sin(tau));
    gm.tileH = Math.max(16, (gm.planeH - G.gap * (G.rows - 1)) / G.rows); gm.tileW = gm.tileH * G.aspect; gm.step = gm.tileW + G.gap;
    // fixed height · each card keeps its artwork's own proportions (clamped .7–1.8), so nothing gets cropped hard
    const wOf = k => gm.tileH * clamp(LAB[k].a, .5, 2.4);   // fixed height · width follows each artwork's own proportions (prepare widths before upload)
    gm.D = Math.max(W, H) * 1.5; stage.style.perspective = G.tilt > 0 ? gm.D + 'px' : 'none';
    canvas.style.width = gm.planeW + 'px'; canvas.style.height = gm.planeH + 'px';
    canvas.style.transform = `translate(-50%,-50%) rotateX(${G.tilt}deg) rotateZ(${G.angle}deg)`;
    stage.style.setProperty('--gm-radius', G.radius + 'px'); stage.style.setProperty('--gm-gap', G.gap + 'px');
    const top0 = (gm.planeH - G.rows * gm.tileH - (G.rows - 1) * G.gap) / 2, old = gm.rows;
    // each row loops its own run of LAB (row 1 = first chunk, row 2 = the next …), in the order written above
    const N = LAB.length, per = Math.ceil(N / G.rows);
    const rowsSeq = [...Array(G.rows)].map((_, r) => {
      const one = [...Array(N)].map((_, k) => k).slice(r * per, (r + 1) * per);
      const seq = [...one]; let len = one.reduce((a, k) => a + wOf(k) + G.gap, 0);
      while (len < gm.planeW + gm.tileH * 2) { one.forEach(k => { seq.push(k); len += wOf(k) + G.gap; }); }
      // where the row starts: put LAB_FIRST[r] at LAB_FIRST_X[r] of the stage width on the first screen
      const fi = LAB.findIndex(L => L.id === LAB_FIRST[r]); let xi = 0;
      for (const k of seq) { if (k === fi) break; xi += wOf(k) + G.gap; }
      const off0 = fi >= 0 && seq.includes(fi) ? wrap((LAB_FIRST_X[r] ?? .1) * W - xi - W / 2 + gm.planeW / 2, len) : r * gm.step * .37;
      return { seq, period: len, off0 };
    });
    canvas.innerHTML = rowsSeq.map(({ seq, period }, r) => { const copies = Math.ceil(gm.planeW / period) + 2;
      return `<div class="gm-row" style="top:${(top0 + r * (gm.tileH + G.gap)).toFixed(1)}px">${[...Array(copies)].map(() => seq.map(k => { const L = LAB[k];
        return `<div class="dw-tile gm-tile" data-k="${k}" data-col="${r}" data-cursor="peek" tabindex="-1" style="width:${wOf(k).toFixed(1)}px;height:${gm.tileH.toFixed(1)}px"><div class="dw-inner"><img src="assets/lab/${L.id}.${L.ext || 'webp'}" alt="${t(L.t)}" loading="lazy" decoding="async" draggable="false"></div></div>`; }).join('')).join('')}</div>`; }).join('');
    gm.rows = $$('.gm-row', canvas).map((el, r) => { let x = 0; const tiles = $$('.dw-tile', el).map(tEl => { const w = wOf(+tEl.dataset.k), o = { el: tEl, spot: 0, x, w }; x += w + G.gap; return o; });
      return { el, period: rowsSeq[r].period, off: old[r] ? old[r].off : rowsSeq[r].off0, shift: old[r] ? old[r].shift : 0, tiles }; });
    const seen = new Set(); $$('.dw-tile', canvas).forEach(el => { if (!seen.has(el.dataset.k)) { seen.add(el.dataset.k); el.tabIndex = 0; } });
    gmMask(); frameGM(performance.now(), true);
  }
  function frameGM(now, once) {
    raf = 0;
    const dt = clamp((now - (last || now)) / 1000, .001, .05); last = now;
    const y = scrollY, sv = (y - sc.y) / dt; if (y !== sc.y) lastScrollT = now; sc.y = y; sc.v += (clamp(sv, -4000, 4000) - sc.v) * (1 - Math.exp(-dt / .18));
    const r0 = stage.getBoundingClientRect(), W = r0.width, inside = inWall && mx >= 0;
    const n = inside ? clamp((mx - r0.left - W / 2) / (W / 2), -1, 1) : 0;
    const PACE = [1, .86, 1.12, .94], TAU = [.42, .32, .26, .22];
    // pointer in plane space (angle / tilt are 0 in this config, kept for completeness)
    const px = mx - r0.left - W / 2, py = my - r0.top - r0.height / 2, tau = G.tilt * Math.PI / 180, th_ = G.angle * Math.PI / 180;
    const fy = tau ? py * gm.D / (gm.D * Math.cos(tau) + py * Math.sin(tau)) : py, fx = tau ? px * (gm.D - fy * Math.sin(tau)) / gm.D : px;
    const planeX = fx * Math.cos(th_) + fy * Math.sin(th_) + gm.planeW / 2, planeY = -fx * Math.sin(th_) + fy * Math.cos(th_) + gm.planeH / 2;
    const reach = (.6 + 2.2 * G.spotlight) * Math.max(gm.tileW, gm.tileH), spotOn = G.dim > 0 || G.grayscale;
    gm.rows.forEach((row, r) => {
      const sign = G.dir === 'left' ? -1 : G.dir === 'right' ? 1 : (r % 2 ? 1 : -1), pace = PACE[r % 4];
      if (!REDUCED) row.off += (G.speed + Math.abs(sc.v) * G.scroll) * sign * pace * dt;
      const target = REDUCED ? 0 : G.parallax * gm.tileW * 1.2 * n * (r % 2 ? -1 : 1);
      row.shift += (target - row.shift) * (1 - Math.exp(-dt / TAU[r % 4]));
      const x = -row.period + wrap(row.off + row.shift, row.period);
      row.el.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (spotOn) { const ry = parseFloat(row.el.style.top) + gm.tileH / 2;
        row.tiles.forEach(tl => { const cx = x + tl.x + tl.w / 2, d = Math.hypot(cx - planeX, ry - planeY) / reach;
          const s = Math.min(1, Math.max(0, (d - .25) / .75)), want = inside && G.spotlight > 0 ? 1 - s * s * (3 - 2 * s) : 0;
          const v = tl.spot + (want - tl.spot) * (1 - Math.exp(-dt / .22)); if (Math.abs(v - tl.spot) > .004 || (v === 0 && tl.spot !== 0)) { tl.spot = v; tl.el.style.setProperty('--spot', v.toFixed(3)); } }); }
    });
    // hit-test from the layout we already know (no DOM reads → no forced reflow while the page scrolls)
    let hitEl = null, lx = 0, ly = 0;
    if (inside) {
      const ox = planeX, oy = planeY, top0 = parseFloat(gm.rows[0].el.style.top), rr = Math.floor((oy - top0) / (gm.tileH + G.gap));
      if (rr >= 0 && rr < gm.rows.length && (oy - top0) - rr * (gm.tileH + G.gap) <= gm.tileH) {
        const row = gm.rows[rr], rx = -row.period + wrap(row.off + row.shift, row.period), lxp = ox - rx;
        const hit = row.tiles.find(tl => lxp >= tl.x && lxp <= tl.x + tl.w);
        if (hit) { hitEl = hit.el; lx = (lxp - hit.x) / hit.w; ly = ((oy - top0) - rr * (gm.tileH + G.gap)) / gm.tileH; }
      }
    }
    const scrolling = now - lastScrollT < 220;
    setActive(hitEl, scrolling);
    if (hitEl) {   // per-card spotlight + gentle tilt toward the pointer
      const inr = hitEl.firstElementChild;
      inr.style.setProperty('--mx', (lx * 100).toFixed(1) + '%'); inr.style.setProperty('--my', (ly * 100).toFixed(1) + '%');
      inr.style.setProperty('--rx', ((.5 - ly) * 7).toFixed(2) + 'deg'); inr.style.setProperty('--ry', ((lx - .5) * 9).toFixed(2) + 'deg');
    }
    if (!once && visible) loop();
  }
  function layout() {
    if (GM) return layoutGM();
    const W = stage.clientWidth, H = stage.clientHeight, mob = W < 700;
    const k = mob ? clamp(W / 640, .5, .7) : clamp(W / 1440, .72, 2.2);          // design scale (1 = 1440px stage)
    tw = Math.round(C.tileW * k); th = Math.round(C.tileH * k); gap = Math.round(C.gap * k);
    // enough columns to overfill the (scaled, pushed-back) plane at any width
    const N = Math.max(mob ? 3 : C.columns, Math.ceil(W / (tw + gap)) + 1);
    const edge = Math.max(0, (1 - C.fade) * 100);
    [['--dw-g2', gap / 2 + 'px'], ['--dw-lift', C.lift * Math.min(k, 1.4) + 'px'], ['--dw-dim', touch ? Math.min(C.dim, .9) : C.dim], ['--dw-radius', Math.round(C.radius * Math.max(.8, Math.min(k, 1.6))) + 'px'],
     ['--dw-overlay', C.overlay], ['--dw-edge', edge + '%']].forEach(([n, v]) => stage.style.setProperty(n, v));
    const unit = th + gap, dirSign = C.dir === 'up' ? 1 : -1;
    cols = [...Array(N)].map((_, c) => {
      // each column runs through its own rotation of the artworks (stride 7 is coprime with 12 → no repeats inside a column)
      const items = [...Array(LAB.length)].map((_, j) => ((c * 5 + j) * STRIDE) % LAB.length);   // every column holds all works, each column starts elsewhere
      const copyH = Math.max(unit, items.length * unit), copies = Math.max(2, Math.ceil(H * 1.7 / copyH) + 1);
      const pseudo = frac(c * .6180339887 + .35) * 2 - 1, alt = c % 2 ? -1 : 1;
      return { items, copyH, copies, alt, base: C.speed * k * (1 + C.variance * pseudo) * dirSign * alt, vel: 0, off: copyH * frac(c * .37) };
    });
    canvas.innerHTML = cols.map((col, c) => `<div class="dw-col" style="width:${tw + gap}px"><div class="dw-track">${
      [...Array(col.copies)].map(() => col.items.map(k => { const L = LAB[k]; return `<div class="dw-tile" data-k="${k}" data-col="${c}" data-cursor="peek" tabindex="-1" style="height:${unit}px"><div class="dw-inner"><img src="assets/lab/${L.id}.${L.ext || 'webp'}" alt="${t(L.t)}" loading="lazy" decoding="async" draggable="false"><span class="dw-cap mono"><b>${pad2(k + 1)}</b><span class="dw-t">${t(L.t)}</span><i>${L.tools[0]}</i></span></div></div>`; }).join('')).join('')
    }</div></div>`).join('');
    cols.forEach((col, c) => { col.track = canvas.children[c].firstElementChild; });
    // keyboard: one focusable tile per artwork (the first copy)
    const seen = new Set(); $$('.dw-tile', canvas).forEach(el => { if (!seen.has(el.dataset.k)) { seen.add(el.dataset.k); el.tabIndex = 0; } });
    frame(performance.now(), true);
  }
  function frame(now, once) {
    if (GM) return frameGM(now, once);
    raf = 0;
    const dt = Math.min(.05, (now - (last || now)) / 1000) || 1 / 60; last = now;
    // page-scroll velocity (px/s), smoothed
    const y = scrollY, sv = dt ? (y - sc.y) / dt : 0; if (y !== sc.y) lastScrollT = now; sc.y = y;
    // tiles keep sliding under a still pointer (scroll / drift) → keep the lifted tile in sync
    if (inWall && mx >= 0) { const el = document.elementFromPoint(mx, my), tl = el && el.closest('.dw-tile'); if (tl && canvas.contains(tl)) setActive(tl); } sc.v += (clamp(sv, -4000, 4000) - sc.v) * (1 - Math.exp(-dt / .18));
    if (!REDUCED) cols.forEach((col, c) => {
      const scrolling = now - lastScrollT < 260;
      const frozen = !scrolling && (C.pauseOnHover ? inWall : c === hoverCol);
      const target = frozen ? 0 : col.base + sc.v * C.scroll * col.alt;
      col.vel += (target - col.vel) * (1 - Math.exp(-dt / (frozen ? .16 : .28)));
      col.off = wrap(col.off + col.vel * dt, col.copyH);
    });
    cols.forEach(col => { col.track.style.transform = `translate3d(0,${(-col.off).toFixed(2)}px,0)`; });
    // plane: pointer parallax + scroll-driven pitch / zoom while the wall crosses the viewport
    const dp = 1 - Math.exp(-dt / .12); pt.x += (pt.tx - pt.x) * dp; pt.y += (pt.ty - pt.y) * dp;
    const r = stage.getBoundingClientRect(), p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
    const pitch = REDUCED ? 0 : (.5 - p) * 22, zoom = 1.18 + (REDUCED ? 0 : Math.pow(Math.abs(p - .5) * 2, 2) * .16), roll = REDUCED ? 0 : (p - .5) * -5;
    canvas.style.transform = `translate(-50%,-50%) scale(${zoom.toFixed(4)}) rotateX(${(C.tilt + pitch + pt.y).toFixed(3)}deg) rotateY(${(C.turn + pt.x).toFixed(3)}deg) rotateZ(${roll.toFixed(3)}deg) translateZ(${-C.depth}px)`;
    if (!once && visible) loop();
  }
  function loop() { if (!raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = 0; sc.y = scrollY; loop(); } }, { rootMargin: '120px 0px' }).observe(stage);

  /* ---- GridDistortion on the hovered tile — vanilla WebGL2 port of React Bits <GridDistortion>
     (grid 47 · radius .1 · strength .19 · relaxation .9 · mode drag · softness 0 · chroma 0 · idle .3 · clickRipple · intro).
     One shared canvas hops into whichever tile is lifted; the displacement field lives on the CPU. */
  const gd = (() => {
    const G = { grid: 47, radius: .1, strength: .19, relaxation: .9, mode: 'drag', softness: 0, chroma: 0, idle: .3, clickRipple: true, intro: true };
    if (!FINE) return { attach() {} };
    const cv = document.createElement('canvas'); cv.className = 'dw-gd'; cv.setAttribute('aria-hidden', 'true');
    const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return { attach() {} };
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 pos; out vec2 vUv; void main(){ vUv = pos * .5 + .5; gl_Position = vec4(pos, 0., 1.); }`));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uImage, uField; uniform vec2 uGrid, uCover; uniform float uSoftness, uChroma, uReveal;
vec2 F(vec2 c){ c = clamp(c, vec2(0.), uGrid - 1.); return texelFetch(uField, ivec2(c), 0).rg; }
vec3 img(vec2 uv){ return texture(uImage, (uv - .5) * uCover + .5).rgb; }
void main(){
  vec2 uv = vec2(vUv.x, 1. - vUv.y), g = uv * uGrid;
  vec2 blocky = F(floor(g));
  vec2 p = g - .5, i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  vec2 soft = mix(mix(F(i), F(i + vec2(1, 0)), f.x), mix(F(i + vec2(0, 1)), F(i + vec2(1, 1)), f.x), f.y);
  vec2 s = mix(blocky, soft, uSoftness); float sp = uChroma * .35;
  vec3 c = vec3(img(uv - s * (1. + sp)).r, img(uv - s).g, img(uv - s * (1. - sp)).b);
  o = vec4(c * uReveal, uReveal);
}`));
    gl.linkProgram(pr); gl.useProgram(pr);
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'pos'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n);
    gl.uniform1i(U('uImage'), 0); gl.uniform1i(U('uField'), 1); gl.uniform1f(U('uSoftness'), G.softness); gl.uniform1f(U('uChroma'), G.chroma);
    const fieldTex = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, fieldTex);
    [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    const texCache = new Map();
    function texFor(im) {
      let e = texCache.get(im.currentSrc || im.src); if (e) return e;
      const tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
      e = { tx, a: im.naturalWidth / im.naturalHeight }; texCache.set(im.currentSrc || im.src, e); return e;
    }
    let host = null, tex = null, W = 1, H = 1, cols = 2, rows = 1, sim = null, out = null, raf = 0, last = 0, reveal = 0, rTarget = 0, idleT = 0, still = 0, phantom = 0, ripples = [];
    const ptr = { x: -1, y: -1, dx: 0, dy: 0, inside: false, moved: false };
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2); W = host.clientWidth; H = host.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
      cols = clamp(Math.round(G.grid), 2, 120); rows = Math.max(1, Math.round(cols * H / W));
      sim = new Float32Array(cols * rows * 2); out = new Float32Array(cols * rows * 2);
      gl.uniform2f(U('uGrid'), cols, rows);
      const A = W / H, I = tex.a; gl.uniform2f(U('uCover'), ...(A > I ? [1, I / A] : [A / I, 1]));
    }
    function scramble() {   // intro: every cell starts knocked out of place, relaxation pulls it home
      const m = Math.min(W, H) * .12;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const h1 = frac(Math.sin(i * 127.1 + j * 311.7) * 43758.5453), h2 = frac(Math.sin(i * 269.5 + j * 183.3) * 43758.5453), q = (j * cols + i) * 2;
        sim[q] = (h1 * 2 - 1) * m / W; sim[q + 1] = (h2 * 2 - 1) * m / H;
      }
    }
    function brush(px, py, dx, dy, weight) {
      const reach = Math.max(1, G.radius * W), cw = W / cols, ch = H / rows, limit = (.25 + G.strength) * .4 * W, speed = Math.hypot(dx, dy);
      const i0 = Math.max(0, Math.floor((px - reach) / cw)), i1 = Math.min(cols - 1, Math.ceil((px + reach) / cw)), j0 = Math.max(0, Math.floor((py - reach) / ch)), j1 = Math.min(rows - 1, Math.ceil((py + reach) / ch));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const ox = (i + .5) * cw - px, oy = (j + .5) * ch - py, d = Math.hypot(ox, oy); if (d > reach) continue;
        const t = Math.pow(1 - (d / reach) ** 2, 2), k = G.strength * 18 * weight * t;
        let vx = dx, vy = dy;
        if (G.mode === 'push' && d > 0) { vx = speed * ox / d; vy = speed * oy / d; } else if (G.mode === 'swirl' && d > 0) { vx = -speed * oy / d; vy = speed * ox / d; }
        const q = (j * cols + i) * 2; let x = sim[q] * W + vx * k, y = sim[q + 1] * H + vy * k;
        const m = Math.hypot(x, y); if (m > 0) { const f = limit * Math.tanh(m / limit) / m; x *= f; y *= f; }
        sim[q] = x / W; sim[q + 1] = y / H;
      }
    }
    function frame(now) {
      raf = 0; if (!host) return;
      const dt = Math.min(.05, (now - (last || now)) / 1000) || 1 / 60; last = now; idleT += dt;
      const decay = Math.pow(G.relaxation, dt * 60); let peak = 0;
      for (let q = 0; q < sim.length; q++) { let v = sim[q] * decay; if (Math.abs(v) < 1e-5) v = 0; sim[q] = v; peak = Math.max(peak, Math.abs(v)); }
      if (ptr.inside && ptr.moved) { brush(ptr.x, ptr.y, ptr.dx, ptr.dy, 1); ptr.dx = ptr.dy = 0; ptr.moved = false; still = 0; } else still += dt;
      phantom = still > 2.5 ? Math.min(1, phantom + dt) : Math.max(0, phantom - dt * 3);
      const iw = REDUCED ? 0 : G.idle * .6 * phantom * phantom;
      if (iw > 0) {
        const P = tt => [W * (.5 + .34 * Math.sin(.43 * tt) + .08 * Math.sin(1.21 * tt + 1.7)), H * (.5 + .30 * Math.sin(.61 * tt + .9) + .08 * Math.cos(1.03 * tt + .4))];
        const [x1, y1] = P(idleT), [x0, y0] = P(idleT - dt); brush(x1, y1, x1 - x0, y1 - y0, iw);
      }
      out.set(sim);
      ripples = ripples.filter(r => (idleT - r.t) / 1.6 < 1);
      if (ripples.length) {
        const span = Math.hypot(W, H), band = Math.max(W / cols, H / rows) * 1.2 + span * .03, amount = W * (.03 + G.strength * .3);
        for (const r of ripples) { const age = (idleT - r.t) / 1.6, front = age * span * .75, fade = (1 - age) ** 2;
          for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
            const ox = (i + .5) * W / cols - r.x, oy = (j + .5) * H / rows - r.y, d = Math.hypot(ox, oy); if (!d) continue;
            const wave = Math.exp(-(((d - front) / band) ** 2)) * fade; if (wave < .002) continue;
            const q = (j * cols + i) * 2; out[q] += ox / d * wave * amount / W; out[q + 1] += oy / d * wave * amount / H;
          } }
      }
      reveal += (rTarget - reveal) * Math.min(1, dt / (rTarget ? .6 : .18) * 3);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, fieldTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, cols, rows, 0, gl.RG, gl.FLOAT, out);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.tx);
      gl.uniform1f(U('uReveal'), reveal); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!rTarget && reveal < .01) { cv.remove(); host = null; return; }
      if (peak > 0 || ripples.length || iw > 0 || Math.abs(reveal - rTarget) > .005 || ptr.inside) raf = requestAnimationFrame(frame);
    }
    const wake = () => { if (!raf && host) { last = 0; raf = requestAnimationFrame(frame); } };
    const local = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / (r.width || 1), (e.clientY - r.top) * H / (r.height || 1), W / (r.width || 1), H / (r.height || 1)]; };
    addEventListener('pointermove', e => {
      if (!host) return; const [x, y, sx, sy] = local(e), inside = x >= 0 && y >= 0 && x <= W && y <= H;
      if (inside && ptr.inside) { ptr.dx += (x - ptr.x); ptr.dy += (y - ptr.y); ptr.moved = true; }
      ptr.x = x; ptr.y = y; ptr.inside = inside; wake();
    }, { passive: true });
    addEventListener('pointerdown', e => { if (!host || !G.clickRipple) return; const [x, y] = local(e); if (x < 0 || y < 0 || x > W || y > H) return; ripples.push({ x, y, t: idleT }); if (ripples.length > 4) ripples.shift(); wake(); });
    return {
      attach(inner) {
        if (!inner) { rTarget = 0; wake(); return; }
        const im = $('img', inner); if (!im || !im.complete || !im.naturalWidth) return;
        tex = texFor(im); host = inner; host.insertBefore(cv, im.nextSibling); size();
        ptr.inside = false; ptr.dx = ptr.dy = 0; still = 0; phantom = 0; ripples = []; reveal = 0; rTarget = 1;
        if (G.intro && !REDUCED) scramble();
        wake();
      },
    };
  })();
  // hover: parallax, lift the tile under the pointer, freeze its column
  const setActive = (el, busy) => {
    if (el === active) { if (el && !busy && !el._gd) { el._gd = true; gd.attach(el.firstElementChild); } return; }
    if (active) { active.classList.remove('on'); active._gd = false; ['--rx', '--ry'].forEach(v => active.firstElementChild.style.removeProperty(v)); }
    active = el; if (el) el.classList.add('on'); hoverCol = el ? +el.dataset.col : -1;
    if (el && !busy) { el._gd = true; gd.attach(el.firstElementChild); } else if (!el) gd.attach(null);
  };
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    inWall = true; mx = e.clientX; my = e.clientY;
    const r = stage.getBoundingClientRect(), max = C.parallax * 8;
    pt.tx = ((e.clientX - r.left) / r.width - .5) * max; pt.ty = -((e.clientY - r.top) / r.height - .5) * max;
    if (GM) { loop(); return; }
    const el = document.elementFromPoint(e.clientX, e.clientY), tile = el && el.closest('.dw-tile');
    if (tile && stage.contains(tile)) setActive(tile);
  });
  stage.addEventListener('pointerleave', () => { pt.tx = pt.ty = 0; inWall = false; mx = my = -1; setActive(null); });
  canvas.addEventListener('focusin', e => { const tl = e.target.closest('.dw-tile'); if (tl) setActive(tl); });
  canvas.addEventListener('focusout', () => setActive(null));
  canvas.addEventListener('click', e => { const tl = e.target.closest('.dw-tile'); if (tl) open(+tl.dataset.k, tl); });
  canvas.addEventListener('keydown', e => { const tl = e.target.closest('.dw-tile'); if (tl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+tl.dataset.k, tl); } });
  // entrance: tiles rise out of the wall as the section arrives
  ScrollTrigger.create({ trigger: stage, start: 'top 80%', once: true, onEnter: () => {
    if (REDUCED) return;
    gsap.fromTo($$('.dw-inner', canvas), { opacity: 0, z: -260 }, { opacity: () => touch ? Math.min(C.dim, .9) : C.dim, z: 0, duration: 1.6, ease: 'expo.out', stagger: { each: .012, from: 'center' }, clearProps: 'opacity,transform' });
  } });
  let rw = 0; addEventListener('resize', () => { const w = stage.clientWidth; if (w !== rw) { rw = w; layout(); } });

  // ---- viewer: a centred reel of large thumbnails (vertical / horizontal), wheel · buttons · keys · swipe ----
  const reel = $('.lb-reel', lb), info = $('.lb-info', lb);
  reel.innerHTML = LAB.map((L, k) => `<figure class="lb-item" data-k="${k}"><img data-src="assets/lab/${L.id}.${L.ext || 'webp'}" alt="${t(L.t)}" draggable="false" decoding="async"></figure>`).join('');  // 上线1：大图浏览器是固定定位的浮层，懒加载也会在首屏就下载全部 32 张图；改为 data-src，接近视觉探索或打开浏览器时再填入
  const items = $$('.lb-item', reel), R = { pos: 0 };
  let cur = -1, mode = 'v', cool = 0, acc = 0, openTl = null;
  mode = 'h';   // horizontal by default; the choice is remembered once you switch
  try { const m = localStorage.getItem('ljw-lab-mode2'); if (m === 'v' || m === 'h') mode = m; } catch (e) {}
  const setMode = m => { mode = m; lb.dataset.mode = m; $$('.lb-mode', lb).forEach(b => b.classList.toggle('on', b.dataset.m === m)); try { localStorage.setItem('ljw-lab-mode2', m); } catch (e) {} place(); };
  function place() {
    const vw = innerWidth, vh = innerHeight, mob = vw < 820;
    const H0 = mob ? vh * (mode === 'v' ? .4 : .42) : mode === 'v' ? Math.min(vh * .56, 620) : Math.min(vh * .6, 640);
    items.forEach((el, i) => {
      const L = LAB[i]; let h = H0, w = h * L.a; const maxW = mode === 'v' ? vw * (mob ? .84 : .42) : vw * (mob ? .8 : .46); if (w > maxW) { w = maxW; h = w / L.a; }
      const d = i - R.pos, ad = Math.abs(d);
      if (ad > 3.2) { el.style.visibility = 'hidden'; return; } el.style.visibility = '';
      const sc = 1 - Math.min(ad, 1.6) * .3, gapV = H0 * (mob ? 1.02 : .74), gapH = Math.min(vw * .34, H0 * 1.05);
      const x = mode === 'h' ? d * gapH : 0, y = mode === 'v' ? d * gapV : 0;
      el.style.width = w + 'px'; el.style.height = h + 'px';
      el.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      el.style.opacity = (1 - Math.min(ad, 2.4) * .34).toFixed(3); el.style.zIndex = String(100 - Math.round(ad * 10));
      el.classList.toggle('on', ad < .5);
    });
  }
  function fill(k, dir) {
    const L = LAB[k], idx = $('.lb-idx', lb), ttl = $('.lb-title', lb);
    const set = () => { idx.textContent = pad2(k + 1); ttl.textContent = t(L.t); };
    if (dir == null || REDUCED) return set();
    gsap.timeline().to(info.children, { yPercent: -dir * 60, opacity: 0, duration: .25, ease: 'power2.in', stagger: .03 })
      .add(set).fromTo(info.children, { yPercent: dir * 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .05 });
  }
  function go(k) {
    k = (k + LAB.length) % LAB.length; if (k === cur) return;
    // shortest way round the loop
    let target = k; const n = LAB.length; if (Math.abs(target - R.pos) > n / 2) target += target > R.pos ? -n : n;
    const dir = Math.sign(target - R.pos) || 1;
    if (target !== k) { R.pos += k - target; }   // re-anchor so the tween stays short
    cur = k; fill(k, dir);
    gsap.to(R, { pos: k, duration: REDUCED ? 0 : .9, ease: 'expo.out', overwrite: true, onUpdate: place });
  }
  function open(k) {
    $$('img[data-src]', reel).forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
    cur = -1; R.pos = k; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); if (lenis) lenis.stop();
    setMode(mode); cur = k; fill(k);
    if (openTl) openTl.kill();
    openTl = gsap.timeline()
      .fromTo($('.lb-bg', lb), { opacity: 0 }, { opacity: 1, duration: .5, ease: 'power2.out' })
      .fromTo(reel, { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: 1, ease: 'expo.out' }, .05)
      .fromTo(info.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, ease: 'expo.out', stagger: .06 }, .3)
      .fromTo(['.lb-nav', '.lb-close', '.lb-modes'].map(q => $(q, lb)), { opacity: 0 }, { opacity: 1, duration: .5 }, .4);
  }
  function close() {
    if (cur < 0) return;
    if (openTl) openTl.kill();
    gsap.timeline({ onComplete: () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); cur = -1; if (lenis) lenis.start(); } })
      .to([reel, info, $('.lb-nav', lb), $('.lb-close', lb), $('.lb-modes', lb)], { opacity: 0, duration: .35, ease: 'power2.in' }, 0)
      .to($('.lb-bg', lb), { opacity: 0, duration: .45 }, .15)
      .add(() => gsap.set([reel, info], { clearProps: 'opacity,transform' }));
  }
  $('.lb-close', lb).addEventListener('click', close);
  // a click anywhere that isn't an image or a control closes the viewer
  lb.addEventListener('click', e => { if (cur >= 0 && !e.target.closest('.lb-item, .lb-nav, .lb-modes, .lb-close, .lb-info')) close(); });
  $('.lb-prev', lb).addEventListener('click', () => go(cur - 1));
  $('.lb-next', lb).addEventListener('click', () => go(cur + 1));
  $$('.lb-mode', lb).forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
  items.forEach((el, i) => el.addEventListener('click', () => {
    if (i !== cur) return go(i);
    const L = LAB[i]; if (L.href) window.open(L.href, '_blank', 'noopener');   // a real link opens; otherwise the active image just stays put
  }));
  lb.addEventListener('wheel', e => {
    e.preventDefault(); if (cur < 0) return;
    const now = performance.now(), dl = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    acc += dl; if (now < cool) return;
    if (Math.abs(acc) > 30) { go(cur + Math.sign(acc)); acc = 0; cool = now + 420; }
  }, { passive: false });
  addEventListener('keydown', e => { if (cur < 0) return; if (e.key === 'Escape') close(); else if (['ArrowRight', 'ArrowDown'].includes(e.key)) { e.preventDefault(); go(cur + 1); } else if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); go(cur - 1); } });
  let sx = 0, sy = 0; lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy, d = Math.abs(dx) > Math.abs(dy) ? dx : dy; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); }, { passive: true });
  addEventListener('resize', () => { if (cur >= 0) place(); });

  layout(); rw = stage.clientWidth;
  return { lang() { $$('.dw-tile', canvas).forEach(el => { const it = LAB[+el.dataset.k], tt = $('.dw-t', el); if (tt) tt.textContent = t(it.t); $('img', el).alt = t(it.t); }); $$('.lb-item img', reel).forEach((im, k) => im.alt = t(LAB[k].t)); if (cur >= 0) fill(cur); } };
})();

/* ---------- Contact: résumé request (pre-filled e-mail), copy e-mail, socials from config ---------- */
function setCvMail() {
  const a = $('.ct-cv'); if (!a) return;
  const M = LANG === 'zh'
    ? { s: '索取简历｜来自作品集网站', b: '你好，佳威：\n\n我是 ____（公司 / 职位），在你的作品集网站上看到了你的作品，想索取一份完整简历。\n\n招聘岗位：\n联系方式：\n\n谢谢！' }
    : { s: 'Résumé request — via your portfolio', b: 'Hi Jiawei,\n\nI\'m ____ (company / role). I came across your portfolio and would like to request your full résumé.\n\nRole:\nBest way to reach me:\n\nThanks!' };
  a.href = `mailto:liaojiawei321@163.com?subject=${encodeURIComponent(M.s)}&body=${encodeURIComponent(M.b)}`;
}
if (SOCIALS.length) {
  const ul = $('.ct-social'), ft = $('.ft-social');
  ul.innerHTML = SOCIALS.map(x => `<li><a href="${x.url}" target="_blank" rel="noopener">${x.name}<i>↗</i></a></li>`).join(''); ul.hidden = false;
  ft.insertAdjacentHTML('beforeend', SOCIALS.map(x => `<a href="${x.url}" target="_blank" rel="noopener">${x.name}</a>`).join('')); ft.hidden = false;
}
$('.copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = UI[LANG].copied; b.classList.add('done'); }
  catch (err) { const r = document.createRange(); r.selectNodeContents($('.ce-txt')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  setTimeout(() => { b.textContent = UI[LANG].copy; b.classList.remove('done'); }, 1800);
});

applyLang(LANG, false); // 自动判断的结果不写入记忆，只有手动点切换才记住
addEventListener('load', () => { fitFooter(); ScrollTrigger.refresh(); });
})();
