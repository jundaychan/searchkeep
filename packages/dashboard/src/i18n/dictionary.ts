/**
 * Simplified Chinese overlay dictionary for Searchkeep dashboard.
 * Uses strict allowlist matching (exact phrases + parameterized regex patterns)
 * so user business data (queries, URLs, domains, reviews) is never mangled.
 */

export interface PatternRule {
  pattern: RegExp;
  replace: (...args: string[]) => string;
}

export interface TranslateOptions {
  /** Optional UI context hint for ambiguous short labels. */
  context?: 'dimension' | 'pill' | 'default';
}

/** Exact phrase translations extracted from upstream dashboard views and components. */
export const EXACT_TRANSLATIONS: Record<string, string> = {
  // Navigation, Shell & Area Switcher
  Overview: '概览',
  'GEO funnel': 'GEO 漏斗',
  Search: '搜索',
  Performance: '表现分析',
  Compare: '周期对比',
  Opportunities: '增长机会',
  'AI crawlers': 'AI 爬虫',
  'AI referrals': 'AI 引荐',
  Site: '站点',
  Sites: '站点',
  Apps: '应用',
  Technical: '技术诊断',
  Store: '商店',
  Acquisition: '获客分析',
  'Ratings & reviews': '评分与评论',
  Stability: '稳定性',
  Settings: '设置',
  'App overview': '应用概览',
  Area: '区域',
  Main: '主导航',
  'Searchkeep overview': 'Searchkeep 概览',
  'No data synced yet': '尚未同步数据',
  'Local development mode with demo data': '本地开发模式（含演示数据）',
  'Switch to light theme': '切换为浅色主题',
  'Switch to dark theme': '切换为深色主题',
  'Open menu': '打开菜单',
  'Close menu': '关闭菜单',
  'Loading Searchkeep': '正在加载 Searchkeep',
  'Searchkeep could not start': 'Searchkeep 无法启动',
  'No site configured': '未配置站点',
  'No app configured': '未配置应用',
  'Switch site': '切换站点',
  'Switch app': '切换应用',
  'Add your first site': '添加你的第一个站点',
  'Just the domain. Connect sources in the same form.': '只需填写域名，可在同一表单中连接数据源。',
  'Add a site': '添加站点',
  'Add your first app': '添加你的第一个应用',
  'The App Store Apple ID, the Google Play package name, or both. Its store data stays apart from your sites.':
    '填写 App Store Apple ID、Google Play 包名，或两者都填。应用商店数据与网站数据分开保存。',
  'Add an app': '添加应用',

  // Date range & global filters
  Filters: '筛选器',
  'Search engine': '搜索引擎',
  'Brand filter': '品牌筛选',
  'Choose a date range': '选择日期范围',
  'Last 7 days': '最近 7 天',
  'Last 28 days': '最近 28 天',
  'Last 90 days': '最近 90 天',
  'Last 6 months': '最近 6 个月',
  'Last 12 months': '最近 12 个月',
  'Last 16 months': '最近 16 个月',
  'All time': '全部时间',
  'Custom range': '自定义范围',
  'Start date': '开始日期',
  'End date': '结束日期',
  'Apply range': '应用范围',
  'All queries': '全部查询',
  Brand: '品牌词',
  'Non-brand': '非品牌词',
  'Both stores': '全部商店',
  'Needs query × page data, which only Search Console provides': '需要查询词 × 页面交叉数据，仅 Search Console 提供',

  // Core KPIs & Common Controls
  Clicks: '点击量',
  Impressions: '展示量',
  'Avg. position': '平均排名',
  Position: '排名',
  'Current period': '当前周期',
  'Previous period': '上一周期',
  'Year before': '去年同期',
  Current: '当前',
  Previous: '上期',
  'Change vs the previous period': '与上一周期的变化',
  'Previous period still syncing': '上一周期仍在同步中',
  'Not reported by Bing': 'Bing 未提供此指标',
  'Not reported by Google': 'Google 未提供此指标',
  Explore: '查看详情',
  'Open funnel': '打开漏斗',
  'All crawlers': '全部爬虫',
  'See which': '查看明细',
  'Search performance': '搜索表现',
  'Weekly totals (Bing reports weeks)': '按周汇总（Bing 按周统计）',
  'Daily totals, current vs previous period': '按天汇总，当前周期对比上一周期',
  'Chart source': '图表数据源',
  'Chart metric': '图表指标',
  'No data in this range yet': '该时间范围内暂无数据',
  'Try a longer range.': '请尝试选择更长的时间范围。',
  'Sync now': '立即同步',
  'Syncing…': '同步中…',
  'Sync now: pull what is new right away': '立即同步：马上拉取最新数据',
  'No Search Console data in this range': '该时间范围内暂无 Search Console 数据',
  'No Bing data in this range': '该时间范围内暂无 Bing 数据',
  'No Search Console data in this range. Set gscProperty and the service account secrets.':
    '该时间范围内暂无 Search Console 数据。请配置 gscProperty 与服务账号密钥。',
  'No Bing data in this range. Set bingSiteUrl and BING_API_KEY to add Bing.':
    '该时间范围内暂无 Bing 数据。请配置 bingSiteUrl 与 BING_API_KEY 以接入 Bing。',
  'The progress above shows what is syncing. This page fills in as data arrives, no reload needed.':
    '上方进度条展示当前同步状态。数据到达后页面会自动填充，无需刷新。',
  'Requests from AI bots': '来自 AI 爬虫的请求',
  'No AI crawler requests recorded': '暂无 AI 爬虫请求记录',
  'Set cloudflareZoneId for this site; the zone must be proxied through Cloudflare.':
    '请为此站点配置 cloudflareZoneId；对应区域必须开启 Cloudflare 代理（橙色云朵）。',
  'Top AI crawlers by requests': '按请求量排行的热门 AI 爬虫',
  'Quick wins': '快速突破',
  'Queries on page 1–2 that are close to the top.': '位于第 1–2 页、接近头部排名的查询词。',
  'Content decay': '内容衰减',
  'Pages losing clicks week over week.': '周点击量持续下滑的页面。',
  'Compare periods': '周期对比',
  'Gainers and losers against the previous period.': '对比上一周期的增长与下滑明细。',
  'Technical health': '技术健康度',
  'Web Vitals, sitemaps and crawl issues.': 'Web Vitals、站点地图与抓取问题。',
  Share: '分享',
  Copy: '复制',
  Copied: '已复制',
  Cancel: '取消',
  Close: '关闭',
  Clear: '清除',
  Edit: '编辑',
  Remove: '移除',
  Retry: '重试',
  Details: '详情',
  Dismiss: '关闭',
  'Show fewer': '收起',
  Show: '显示',
  All: '全部',
  None: '无',
  Unknown: '未知',
  Other: '其他',
  'Other (grouped)': '其他（已归组）',
  Status: '状态',
  Source: '数据源',
  Sources: '来源',
  Dataset: '数据集',
  From: '起始',
  To: '结束',
  Days: '天数',
  Rows: '行数',
  Task: '任务',
  Message: '消息',
  Triggered: '触发方式',
  Trigger: '触发方式',
  Started: '开始时间',
  Took: '耗时',
  Scheduled: '定时任务',
  Manual: '手动触发',
  total: '总计',
  'No data': '暂无数据',
  'No data yet': '暂无数据',
  'Not available': '暂不可用',
  'Not configured yet': '尚未配置',
  'Connection problem': '连接异常',
  'Could not load this data': '无法加载该数据',
  'Something went wrong.': '发生未知错误。',
  'See Settings → Setup checks for what is set up.': '请前往「设置 → 配置检查」查看当前配置状态。',
  'Settings → Setup checks': '设置 → 配置检查',
  See: '请参阅',
  'for what is set up.': '以查看当前配置状态。',
  Set: '请配置',
  'for this site; the zone must be proxied through Cloudflare.': '（对应站点区域须开启 Cloudflare 代理）。',
  'for this site; data appears after the next sync.': '（配置后将在下次同步时显示数据）。',
  'for this site (the zone must be proxied, orange cloud) and give the API token Zone Analytics Read.':
    '（区域须开启 Cloudflare 橙色云代理），并为 API Token 授予 Zone Analytics Read 权限。',
  'for this site (the zone must be proxied) and give the API token Zone Analytics Read.':
    '（区域须开启 Cloudflare 代理），并为 API Token 授予 Zone Analytics Read 权限。',
  'Web Vitals come from Cloudflare Web Analytics. Set': 'Web Vitals 数据来自 Cloudflare Web Analytics。请为此站点配置',
  'They come from Cloudflare, like the AI crawlers: set': '数据来自 Cloudflare（与 AI 爬虫相同）：请为此站点配置',
  'Each step comes from a different source: AI crawler requests from Cloudflare (': '每个阶段来自不同数据源：AI 爬虫请求来自 Cloudflare（',
  '), AI visits from Cloudflare Web Analytics (': '），AI 访问来自 Cloudflare Web Analytics（',
  ') and clicks from Search Console and Bing.': '），搜索点击来自 Search Console 与 Bing。',
  'in Claude Code, select searchkeep and choose Authenticate.': '，选择 searchkeep 并点击 Authenticate 完成认证。',
  'The first connection opens a Cloudflare Access sign-in (Managed OAuth with PKCE). Tools are read-only unless':
    '首次连接会打开 Cloudflare Access 登录页（Managed OAuth + PKCE）。工具默认只读，除非已设置',
  'is set.': '。',
  'Receives a JSON POST with': '将收到包含以下字段的 JSON POST 请求：',
  and: '和',
  'To pick from a list, add': '如需从下拉列表选择，请为 API Token 添加',
  'to the API token.': '权限。',
  'The zone must be proxied through Cloudflare (orange cloud). Zone ID: Cloudflare dashboard → your domain → Overview.':
    '该区域必须开启 Cloudflare 代理（橙色云朵）。Zone ID 位置：Cloudflare 控制台 → 你的域名 → Overview。',
  'Notes about this data': '数据说明',
  '1 note about this data': '1 条数据说明',

  // GEO Funnel
  Crawled: '已抓取',
  Cited: '被引用',
  'AI visits': 'AI 访问',
  'AI crawler requests': 'AI 爬虫请求',
  'citations in AI answers': 'AI 回答引用',
  'visits from AI assistants': 'AI 助手引荐访问',
  'clicks from search': '搜索点击',
  'AI Overviews': 'AI 概览',
  "Impressions in Google's AI Overviews and AI Mode (part of Impressions)": '在 Google AI Overviews 与 AI Mode 中的展示量（计入总展示量）',
  'not cited': '未被引用',
  'Crawled by AI bots, but never cited in AI answers': '已被 AI 爬虫抓取，但从未在 AI 回答中被引用',
  'The funnel is empty for this range': '该时间范围内漏斗暂无数据',
  'Check setup': '检查配置',
  'Crawled but never cited': '已抓取但从未被引用',
  'Make their answer easy to quote.': '优化内容结构，让核心答案更易于被 AI 引用。',
  'Pages crawled but never cited, by AI crawler requests': '按 AI 爬虫请求量排序的已抓取但未引用页面',
  'Filter pages': '筛选页面',
  'Filter pages…': '筛选页面…',
  'No pages yet': '暂无页面',
  'GEO funnel by page': '按页面查看 GEO 漏斗',
  'Add a Cited step by': '可通过',
  'importing Bing AI Performance': '导入 Bing AI Performance 数据',
  'Each step counts only pages that reached every earlier step. Hover a total to see it across all pages.':
    '每一步仅统计已通过前面所有步骤的页面。悬停总数可查看全站所有页面的合计值。',

  // Performance
  'Breakdown and filters': '维度拆解与筛选',
  'Search type': '搜索类型',
  'Web search': '网页搜索',
  'Image search': '图片搜索',
  'Video search': '视频搜索',
  'News tab': '新闻标签页',
  Discover: 'Discover 推荐',
  'Google News': 'Google 新闻',
  'Multimodal (Lens)': '多模态（Lens）',
  'Group by': '分组维度',
  Query: '查询词',
  Queries: '查询词',
  Page: '页面',
  Pages: '页面',
  Country: '国家/地区',
  Device: '设备',
  Branded: '品牌词',
  'Non-branded': '非品牌词',
  Day: '按天',
  Week: '按周',
  Month: '按月',
  Desktop: '桌面端',
  Mobile: '移动端',
  Tablet: '平板',
  'All devices': '全部设备',
  'Query contains': '查询词包含',
  'Query contains…': '查询词包含…',
  'Page contains': '页面路径包含',
  'Page contains…': '页面路径包含…',
  'Country (usa)…': '国家代码（如 usa）…',
  'ISO 3166-1 alpha-3 country code, e.g. usa': 'ISO 3166-1 三位字母国家代码，例如 usa',
  'Bing does not provide country or device breakdowns': 'Bing 不提供国家/地区或设备维度拆解',
  'Bing does not report search appearance': 'Bing 不提供搜索外观数据',
  'Bing does not classify branded queries': 'Bing 不对品牌查询词进行分类',
  'Available for web search only': '仅适用于网页搜索',
  'Discover and Google News report pages, not queries': 'Discover 与 Google 新闻仅统计页面，不提供查询词',
  'Search Console reports this separately from queries and pages': 'Search Console 将此维度与查询词和页面分开统计',
  'Brand, query and page filters don’t apply to search appearance.': '品牌、查询词和页面筛选不适用于搜索外观维度。',
  'Brand, query and page filters don’t apply to Google’s branded split.': '品牌、查询词和页面筛选不适用于 Google 品牌词分类维度。',
  'Brand, query and page filters don’t apply to country and device.': '品牌、查询词和页面筛选不适用于国家/地区和设备维度。',
  'Google’s own branded / non-branded classification of all web search traffic, anonymized queries included (from Feb 21, 2026; eligible properties only). It does not use your brand regex.':
    'Google 官方对全部网页搜索流量（含匿名查询）的品牌/非品牌分类（自 2026 年 2 月 21 日起，仅支持符合条件的资源），不使用你自定义的品牌正则。',
  Trend: '趋势图',
  'Lower is better.': '数值越低表示排名越靠前。',
  'Not enough points to draw a trend': '数据点不足，暂无法绘制趋势图',
  'No rows for these filters': '当前筛选条件下无匹配数据',
  'Try a longer range or fewer filters.': '请尝试更长的时间范围或减少筛选条件。',
  '50 rows': '50 行',
  '100 rows': '100 行',
  '250 rows': '250 行',
  '500 rows': '500 行',

  // Compare
  'Compare against': '对比基准',
  'Compare by': '对比维度',
  'Needs a resolved date range': '需要已解析的完整日期范围',
  'No search data in either period': '两个周期均无搜索数据',
  'Choose another range, or wait for the next sync to bring in data.': '请选择其他时间范围，或等待下一次同步拉取数据。',
  Gainers: '增长榜',
  'Largest increase in clicks': '点击量增幅最大',
  'No gainers in this period': '本周期暂无增长项',
  Losers: '下滑榜',
  'Largest drop in clicks': '点击量降幅最大',
  'No losers in this period': '本周期暂无下滑项',
  'Δ Clicks': '点击变化',
  'Δ Position': '排名变化',
  '(not set)': '（未设置）',

  // Opportunities
  'Opportunity reports': '增长机会报告',
  Cannibalization: '关键词蚕食',
  'CTR anomalies': 'CTR 异常',
  'Weeks analysed': '分析周数',
  '12 wk': '12 周',
  '16 wk': '16 周',
  '26 wk': '26 周',
  '52 wk': '52 周',
  'Queries ranking just below the top results with plenty of impressions. Small improvements here move the most clicks.':
    '展示量充足但排名紧随头部之后的查询词，微调优化即可带来最显著的点击增长。',
  'Queries where several of your pages compete for the same impressions. Consolidate or differentiate them.':
    '多个页面竞争同一展示机会的查询词，建议整合页面或明确内容差异。',
  'Queries whose click-through rate is far below what their position usually earns on this site.':
    '点击率显著低于本站同排名常见水平的查询词。',
  'Pages whose weekly clicks have fallen well below their earlier peak, with a downward trend.':
    '周点击量明显低于历史峰值且呈下降趋势的页面。',
  Potential: '增长潜力',
  'Extra clicks per period if this query reached position ~3 at a benchmark CTR':
    '若该查询词升至第 3 名左右并达到基准 CTR，每个周期预计可新增的点击量',
  'CTR vs expected': '实际 / 预期 CTR',
  'Missed clicks': '错失点击',
  'site median': '本站中位数',
  benchmark: '行业基准',
  'Peak / wk': '峰值 / 周',
  'Recent / wk': '近期 / 周',
  Decline: '降幅',
  'No quick wins in this range': '该时间范围内暂无快速突破项',
  'No competing pages found': '未发现相互竞争的页面',
  'No CTR anomalies': '未发现 CTR 异常',
  'No decaying pages': '未发现衰减页面',

  // AI Crawlers & Search Engine Crawlers
  'Requests by purpose': '按抓取用途统计请求',
  Legend: '图例',
  Training: '模型训练',
  'Collects content to train models': '抓取内容用于训练大模型',
  'AI search': 'AI 搜索',
  'Builds indexes for AI search and answers': '为 AI 搜索与问答构建索引',
  'User fetch': '用户即时抓取',
  'Fetches a page because a user asked an assistant': '因用户向 AI 助手提问而实时抓取页面',
  'Unclassified AI agents': '未分类的 AI 代理',
  'Images & video': '图片与视频',
  Ads: '广告',
  Crawler: '爬虫',
  Operator: '运营方',
  Purpose: '用途',
  'HTTP status': 'HTTP 状态码',
  Requests: '请求量',
  Breakdown: '维度明细',
  'Nothing to break down yet': '暂无可拆解数据',
  'AI crawler requests per day, stacked by purpose': '按用途堆叠的每日 AI 爬虫请求量',
  'Share of requests by purpose': '各用途请求占比',
  'Purposes follow each operator’s own documentation. Cloudflare keeps about 30 days of history; Searchkeep keeps everything it has synced.':
    '抓取用途依据各运营方官方文档分类。Cloudflare 仅保留约 30 天历史，Searchkeep 会持久保存所有已同步数据。',
  'Searchkeep reads AI crawler traffic from Cloudflare. Set': 'Searchkeep 通过 Cloudflare 读取 AI 爬虫流量。请为此站点配置',
  'Search engine crawlers': '搜索引擎爬虫',
  'No search engine crawler requests recorded': '暂无搜索引擎爬虫请求记录',
  'Search engine crawler requests per day': '每日搜索引擎爬虫请求量',

  // AI Referrals
  'Web Analytics is not set up for this site': '此站点尚未配置 Web Analytics',
  'Connect Cloudflare Web Analytics to this site in Settings.': '请在设置中为此站点连接 Cloudflare Web Analytics。',
  'Setup checks': '配置检查',
  'Visits from AI assistants': '来自 AI 助手的访问',
  'Page views': '页面浏览量',
  Assistants: 'AI 助手数',
  'By assistant': '按 AI 助手分布',
  'AI visits by assistant': '各 AI 助手带来的访问量',
  'AI referral visits per day': '每日 AI 引荐访问量',
  'Landing pages': '着陆页',
  'AI referral visits by landing page': '按着陆页查看 AI 引荐访问',
  'No AI referral visits in this range': '该时间范围内暂无 AI 引荐访问',

  // Technical
  'Index coverage': '索引覆盖率',
  'Not indexed': '未收录',
  'Rich result issues': '富媒体结果问题',
  'All URLs': '全部 URL',
  Indexed: '已收录',
  Error: '错误',
  Warning: '警告',
  Warnings: '有警告',
  Valid: '有效',
  Invalid: '无效',
  'With errors': '有错误',
  'Not inspected yet': '尚未检查',
  'Inspection failed': '检查失败',
  'Coverage state': '覆盖状态',
  Verdict: '判定结果',
  Coverage: '索引覆盖',
  'Rich results': '富媒体结果',
  'Rich result': '富媒体类型',
  'Last crawl': '最近抓取',
  Checked: '检查日期',
  Issue: '问题',
  'No index coverage yet': '暂无索引覆盖数据',
  'Searchkeep reads the sitemaps Search Console knows once a day and inspects their URLs with the URL Inspection API, a few at a time with the calls each sync has left over. Submit a sitemap in Search Console if none is listed below.':
    'Searchkeep 每天读取一次 Search Console 中的站点地图，并利用每次同步剩余的配额通过 URL Inspection API 分批检查链接。若下方未列出站点地图，请先在 Search Console 中提交。',
  'Sitemap URLs by index status': '按索引状态统计站点地图 URL',
  'URLs by coverage state': '按覆盖状态统计 URL',
  'Sitemap URLs': '站点地图 URL',
  'No rich result issues': '暂无富媒体结果问题',
  'Every inspected URL is indexed': '所有已检查的 URL 均已收录',
  'Changed in the last 7 days': '最近 7 天有变化',
  'Core Web Vitals': 'Core Web Vitals',
  'p75 · real visitors': 'p75 分位 · 真实访客数据',
  'No Web Vitals yet': '暂无 Web Vitals 数据',
  'Largest Contentful Paint': '最大内容绘制',
  'Interaction to Next Paint': '下次绘制交互延迟',
  'Cumulative Layout Shift': '累积布局偏移',
  Good: '良好',
  'Needs improvement': '待改进',
  Poor: '较差',
  Samples: '样本数',
  'Web Vitals by page': '按页面查看 Web Vitals',
  'URL inspection': 'URL 检查',
  'Live from Search Console': '实时查询 Search Console',
  'URL or path': 'URL 或路径',
  Inspect: '检查',
  'Inspecting…': '检查中…',
  'No verdict': '无判定结果',
  Indexing: '索引状态',
  'Page fetch': '页面抓取',
  'Crawled as': '抓取代理',
  'Google canonical': 'Google 选定规范网址',
  'Declared canonical': '页面声明规范网址',
  'Mobile usability': '移动端可用性',
  'Open in Search Console': '在 Search Console 中打开',
  'About 2,000 inspections per property per day.': '每个资源每日约 2,000 次检查配额。',
  'Bing crawl issues': 'Bing 抓取问题',
  'No crawl issues reported': '未发现抓取问题',
  'Bing has not reported crawl problems for this site (or Bing is not connected yet).':
    'Bing 暂未报告此站点的抓取问题（或尚未连接 Bing）。',
  Detected: '发现日期',
  '4xx response': '4xx 响应',
  '5xx response': '5xx 响应',
  'Redirect (301)': '重定向（301）',
  'Redirect (302)': '重定向（302）',
  'Blocked by robots.txt': '被 robots.txt 拦截',
  'DNS error': 'DNS 错误',
  Timeout: '请求超时',
  Sitemaps: '站点地图',
  Sitemap: '站点地图',
  'Fresh from Search Console': '刚从 Search Console 刷新',
  'Last synced from Search Console': '上次从 Search Console 同步',
  'Refresh from Search Console': '从 Search Console 刷新',
  'Refreshing…': '刷新中…',
  'Could not refresh from Search Console': '无法从 Search Console 刷新',
  'No sitemaps on record': '暂无站点地图记录',
  'Submit one in Search Console, then refresh.': '请先在 Search Console 中提交站点地图，然后再刷新。',
  Submitted: '提交时间',
  'Last read by Google': 'Google 最近读取',
  Pending: '处理中',
  Success: '正常',

  // Apps Views
  'Store funnel': '商店转化漏斗',
  'App Store reports are not started for this app yet.': '该应用的 App Store 报告尚未启动。',
  'Apple stopped the App Store reports for this app.': 'Apple 已停止该应用的 App Store 报告。',
  'Apple generates them only after a one-time request with an Admin key. Searchkeep uses that key once and never stores it.':
    'Apple 仅在使用 Admin 密钥发起一次性请求后才会生成分析报告。Searchkeep 仅使用该密钥一次，绝不存储。',
  'Start App Store reports': '启动 App Store 报告',
  'App Store reports': 'App Store 报告',
  'No store connected for this app': '该应用尚未连接商店',
  'Set up App Store Connect or Google Play in Settings, then the sync fills this in.':
    '请在设置中配置 App Store Connect 或 Google Play，随后同步会自动填充数据。',
  'Apps settings': '应用设置',
  'Impressions → product page → first-time download': '展示量 → 产品页浏览 → 首次下载',
  'Store listing visitors → acquisitions': '商店详情页访客 → 新增获取',
  'Product page views': '产品页浏览量',
  'First-time downloads': '首次下载量',
  Conversion: '转化率',
  Redownloads: '重新下载',
  Deletions: '卸载量',
  'Store listing visitors': '商店页访客',
  Acquisitions: '新增获取',
  'Device installs': '设备安装量',
  Installs: '安装量',
  Uninstalls: '卸载量',
  'Active devices': '活跃设备',
  'Revenue and usage': '营收与使用情况',
  Revenue: '营收',
  Proceeds: '净收入',
  Sales: '销售额',
  Purchases: '购买次数',
  'Paying users': '付费用户',
  'Proceeds per download': '单次下载净收入',
  'Proceeds per acquisition': '单次获取净收入',
  Sessions: '会话数',
  'Average session': '平均会话时长',
  'Sessions per device': '单设备会话数',
  'App Store reports arrive 2-5 days late.': 'App Store 报告通常延迟 2–5 天到达。',
  'Google Play files arrive 3-7 days late.': 'Google Play 数据文件通常延迟 3–7 天到达。',
  'Google Play subscriptions': 'Google Play 订阅',
  'New, canceled and active subscriptions': '新增、取消与活跃订阅',
  'Active subscriptions': '活跃订阅',
  New: '新增',
  Canceled: '已取消',
  'Net change': '净变化',
  Product: '商品',
  Active: '活跃',
  Net: '净增',
  'Subscriptions per product': '按商品查看订阅',
  'Active subscriptions per day': '每日活跃订阅数',
  'App Store charts': 'App Store 榜单',
  'Not in the top 100 of any chart checked yet.': '暂未进入已检查榜单的前 100 名。',
  Storefront: '国家/地区商店',
  'Top free': '免费榜',
  'Top paid': '付费榜',
  'Top grossing': '畅销榜',
  'All apps': '总榜',
  Category: '分类榜',
  'Not checked in this storefront': '该商店暂未检查',
  'Not in the top 100': '未进入前 100 名',
  '— means not in the top 100. Free apps are checked in the free charts, paid apps in the paid ones.':
    '“—”表示未进入前 100 名。免费应用检查免费榜，付费应用检查付费榜。',
  'Where people find the app': '用户发现该应用的渠道',
  'Downloads by where people found the app': '按发现渠道统计下载量',
  'No store data in this range': '该时间范围内暂无商店数据',
  Territories: '国家/地区',
  Territory: '国家/地区',
  Downloads: '下载量',
  'Store funnel by territory': '按国家/地区查看商店漏斗',
  'Google Play groups the visitors and downloads of countries with few visitors into Other; its installs by country are not grouped.':
    'Google Play 会将访客较少国家的访客与下载归入“其他”；按国家统计的安装量不归组。',
  Referrers: '引荐来源',
  Referrer: '引荐来源',
  'Websites, apps and UTM sources that sent people to the store page': '将用户引导至商店页面的网站、应用和 UTM 来源',
  'No referrers in this range': '该时间范围内暂无引荐来源',
  "App Store referrers come from Apple's Detailed reports; Google Play lists the UTM sources of third-party referrals.":
    'App Store 引荐数据来自 Apple 详细报告；Google Play 展示第三方引荐的 UTM 来源。',
  Website: '网站',
  Websites: '网站',
  App: '应用',
  'Other apps': '其他应用',
  'UTM source': 'UTM 来源',
  'Your site': '你的站点',
  Browse: '浏览发现',
  'Third-party referrals': '第三方引荐',
  Notifications: '推送通知',
  Institutional: '机构批量采购',
  'Google Play search terms': 'Google Play 搜索词',
  'Searches on Google Play that brought store listing visitors': '为商店页面带来访客的 Google Play 搜索词',
  'No search terms in this range': '该时间范围内暂无搜索词',
  'Search term': '搜索词',
  Visitors: '访客数',
  Change: '变化',
  'Visited, but rarely installed:': '有访问但安装率偏低：',
  Ratings: '评分',
  Rating: '评分',
  Stars: '星级分布',
  'Average rating': '平均评分',
  'Reviews in range': '范围内评论数',
  'Average rating over time': '平均评分趋势',
  'Average rating per day': '每日平均评分',
  Reviews: '用户评论',
  'Newest first. Reviewer names are not stored.': '按最新优先排列，不存储评论者姓名。',
  'Search reviews': '搜索评论',
  'No reviews match': '无匹配的评论',
  Replied: '已回复',
  'Crashes and ANRs': '崩溃与 ANR',
  'No stability data in this range': '该时间范围内暂无稳定性数据',
  'Google Play crash and ANR rates come from the Play Developer Reporting API; App Store crash counts from the App Crashes report.':
    'Google Play 崩溃率与 ANR 率来自 Play Developer Reporting API；App Store 崩溃次数来自 App Crashes 报告。',
  'Crash rate (user-perceived)': '用户感知崩溃率',
  'ANR rate (user-perceived)': '用户感知 ANR 率',
  'User-perceived crash rate': '用户感知崩溃率',
  'User-perceived ANR rate': '用户感知 ANR 率',
  'Crash rate (all)': '总崩溃率',
  'ANR rate (all)': '总 ANR 率',
  'Above Google’s 1.09% threshold': '超过 Google 1.09% 阈值',
  'Threshold 1.09%': '阈值 1.09%',
  'Above Google’s 0.47% threshold': '超过 Google 0.47% 阈值',
  'Threshold 0.47%': '阈值 0.47%',
  Crashes: '崩溃次数',
  ANRs: 'ANR 次数',
  'Devices with crashes': '发生崩溃的设备数',
  'By app version': '按应用版本',
  'No versions in this range': '该时间范围内暂无版本数据',
  'Stability by app version': '按应用版本查看稳定性',
  Version: '版本',
  'User-days': '用户天数',
  'Versions, devices and OS versions': '版本、设备与系统版本',
  'Installs, ratings, sessions and crashes for each': '各维度的安装量、评分、会话数与崩溃数',
  'Break down by': '拆解维度',
  'App version': '应用版本',
  'OS version': '系统版本',
  'Nothing in this range yet': '该时间范围内暂无数据',
  'Google Play writes these files monthly; App Store sessions need people who share analytics.':
    'Google Play 按月生成此类报表；App Store 会话数据依赖开启分析共享的用户。',

  // Settings Navigation & Sections
  'Settings sections': '设置分组',
  Properties: '资产管理',
  Data: '数据管理',
  Sync: '数据同步',
  'Stored data': '已存储数据',
  Deployment: '部署与集成',
  Alerts: '告警通知',
  'AI clients': 'AI 客户端',
  Preferences: '偏好设置',
  Appearance: '外观',
  'Sync in progress': '正在同步',

  // Settings: Appearance
  'Kept in this browser only': '仅保存在当前浏览器中',
  Theme: '主题',
  "System follows your device's light or dark setting.": '跟随系统将自动适配你设备的浅色或深色模式。',
  System: '跟随系统',
  Light: '浅色',
  Dark: '深色',
  Language: '语言',
  'Switch the dashboard interface between English and Simplified Chinese.': '在英文与简体中文之间切换控制台界面语言。',
  'Signed in as': '当前登录账号',
  'Through Cloudflare Access. Its policy in Cloudflare Zero Trust decides who may sign in.':
    '通过 Cloudflare Access 登录，允许登录的人员由 Cloudflare Zero Trust 策略控制。',
  'Sign out': '退出登录',
  'Searchkeep sends no telemetry and loads nothing from third parties.': 'Searchkeep 不发送任何遥测数据，也不从第三方加载外部资源。',

  // Settings: Sites & Apps Managers
  'The sites Searchkeep analyses. Each source is optional; connect what you have.':
    'Searchkeep 负责分析的站点。每个数据源均为可选，按需连接即可。',
  'Add site': '添加站点',
  'Could not save the site': '无法保存站点',
  'Could not load sites': '无法加载站点列表',
  'No sites yet': '暂无站点',
  'Just the domain. Connect sources as you go.': '只需先填域名，数据源可随时补充。',
  Domain: '域名',
  required: '必填',
  'Auto-fill': '自动填充',
  'Looking…': '查找中…',
  'Find this domain in Search Console, Bing and Cloudflare': '从 Search Console、Bing 和 Cloudflare 中自动查找该域名',
  'Without https://. Add each subdomain as its own site.': '无需填写 https://，每个子域名请作为独立站点添加。',
  'Search Console property': 'Search Console 资源',
  'sc-domain:example.com or https://example.com/': '填写 sc-domain:example.com 或 https://example.com/',
  'Bing site URL': 'Bing 站点 URL',
  'As listed in Bing Webmaster Tools.': '与 Bing Webmaster Tools 中列出的地址保持一致。',
  'Cloudflare zone (AI crawlers)': 'Cloudflare Zone（AI 爬虫）',
  'Zone ID': 'Zone ID',
  'Web Analytics site tag': 'Web Analytics 站点标签',
  'Site tag': '站点标签',
  'For AI referral visits and Web Vitals.': '用于统计 AI 引荐访问与 Web Vitals。',
  'Web Analytics account': 'Web Analytics 所属账号',
  'Same as CLOUDFLARE_ACCOUNT_ID': '默认与 CLOUDFLARE_ACCOUNT_ID 相同',
  'Only when the Web Analytics site is in another Cloudflare account. The API token must be able to read that account.':
    '仅当 Web Analytics 站点位于另一个 Cloudflare 账号时需要填写，且 API Token 须具备该账号的读取权限。',
  'Brand regex': '品牌词正则',
  'Optional. Matching queries count as brand.': '可选，命中的查询词将归类为品牌词。',
  'Save changes': '保存更改',
  'Saving…': '保存中…',
  'SITES secret': '来自 SITES 密钥',
  'Defined in the SITES Worker secret; change it there.': '由 Worker 密钥 SITES 定义，请前往该处修改。',
  'Nothing matched this domain in your connected accounts.': '在已连接的账号中未找到与此域名匹配的配置。',
  'Your iOS and Android apps. Their store data is kept apart from the sites.': '你的 iOS 与 Android 应用，其商店数据与网站数据分开保存。',
  'Add app': '添加应用',
  'Could not save the app': '无法保存应用',
  'No apps yet': '暂无应用',
  'Add the App Store Apple ID, the Google Play package name, or both.': '添加 App Store Apple ID、Google Play 包名，或两者都填。',
  Name: '名称',
  'The id is made from it; it cannot change later.': '应用 ID 将由此生成，创建后不可修改。',
  'App Store Apple ID': 'App Store Apple ID',
  'App Store Connect → App Information → Apple ID, or the app’s App Store link.':
    '可在 App Store Connect → App 信息 → Apple ID 获取，或直接粘贴 App Store 链接。',
  'Google Play package': 'Google Play 包名',
  'Or the app’s Google Play link.': '也可直接粘贴应用的 Google Play 链接。',
  'Optional. Referrals from it are marked as your own site.': '可选，来自该站点的引荐将标记为自有站点。',
  'Storefronts for public feeds': '公开榜单国家/地区',
  "Optional, up to 5, most important first. Empty: the app's biggest App Store storefronts, then the largest ones. Used only when the opt-in public App Store feeds are on (APP_STORE_PUBLIC_DATA).":
    '可选，最多 5 个，按重要性排序。留空则默认按主要商店选取。仅在开启公开榜单插件（APP_STORE_PUBLIC_DATA）时生效。',
  'App Store framework reports': 'App Store 框架报告',
  'Optional, up to 10 Framework Usage report names from App Store Connect Analytics, comma-separated. Read with the app_framework_report MCP tool.':
    '可选，最多 10 个 App Store Connect 分析中的 Framework Usage 报告名称（逗号分隔），可通过 app_framework_report MCP 工具读取。',
  'App Store Connect key not set': '未配置 App Store Connect 密钥',
  'Reports not started': '报告未启动',
  'Reports stopped by Apple': 'Apple 已停止报告',
  'Reports and history': '已开启报告与历史',
  Reports: '已开启报告',
  'Start or restart App Store reports, or request history': '启动/重启 App Store 报告，或请求历史快照',
  'APPS secret': '来自 APPS 密钥',
  'Defined in the APPS Worker secret; change it there.': '由 Worker 密钥 APPS 定义，请前往该处修改。',
  'Key file (.p8)': '密钥文件 (.p8)',
  'Key ID': 'Key ID',
  'Issuer ID': 'Issuer ID',
  'Also request history back to January 2024 (one snapshot a month)': '同时请求回溯至 2024 年 1 月的历史数据（每月一份快照）',
  'Start reports': '启动报告',
  'Starting…': '启动中…',
  'App Store reports were not started': '未能启动 App Store 报告',
  'Reports started.': '报告已启动。',
  'Reports were already running.': '报告已在运行中。',
  'Reports started. History requested.': '报告已启动，已同时请求历史数据。',
  'Reports were already running. History requested.': '报告已在运行中，已同时请求历史数据。',

  // Settings: Sync, SyncBanner, SyncProgressCard, SyncStatus
  'Sync progress': '同步进度',
  'How far the sync has come': '当前数据同步进度',
  Waiting: '等待中',
  'Latest days': '近期数据',
  History: '历史回溯',
  Synced: '已同步',
  'Waiting for the first sync': '等待首次同步',
  'Waiting for the first sync. It runs every 15 minutes.': '正在等待首次同步，定时同步每 15 分钟运行一次。',
  'Every site gets its latest days first, round-robin, then history fills in for all sites at once.':
    '系统会先轮询同步每个站点的近期数据，再统一补齐所有站点的历史数据。',
  'The latest days are in for every site. History fills in newest first.': '所有站点的近期数据均已就绪，正在按从新到旧的顺序补齐历史数据。',
  'Everything is in. New days arrive with the daily increments.': '历史与近期数据已全部同步，后续将按日增量更新。',
  'No sites or apps yet.': '暂无站点或应用。',
  'Rows written today': '今日已写入行数',
  'Sync progress per site': '各站点同步进度',
  'Sync progress per app': '各应用同步进度',
  'Not connected': '未连接',
  'No sync has run yet.': '尚未执行过同步。',
  'No sync has run yet': '尚未执行过同步',
  'The first scheduled sync starts within 15 minutes of the deployment becoming ready. Or select Sync now.':
    '部署就绪后 15 分钟内将自动执行首次定时同步，你也可以点击「立即同步」。',
  'Recent runs': '最近运行记录',
  'Scheduled every 15 minutes, plus each Sync now': '每 15 分钟定时执行一次，同时包含每次手动同步',
  'Recent sync runs': '最近同步运行记录',
  'Sync tasks': '同步任务明细',
  'Site or app': '站点或应用',
  'Pull what is due now, within the free-tier limits': '在免费额度限制内立即拉取待更新数据',
  'Sync failed': '同步失败',
  'Sync now failed; see Settings → Sync': '立即同步失败，请查看「设置 → 数据同步」',
  'Latest days syncing': '近期数据同步中',
  'All reports in': '全部报告已同步',
  'Up to date': '已是最新',
  'Needs your action': '需要你处理',
  'Hide until the next visit': '本次访问内隐藏',
  'Sync runs every 15 minutes. This page updates as data arrives; you can also start a sync now.':
    '同步每 15 分钟自动运行一次。数据到达后页面会自动更新，你也可以立即手动触发同步。',
  'Some views are still empty or partial. They fill in as data arrives, no reload needed.':
    '部分视图数据尚不完整，数据同步到位后会自动填充，无需刷新页面。',
  'Long ranges and period comparisons stay incomplete until history is in.': '在历史数据同步完成前，较长周期和同比/环比数据可能暂不完整。',
  'The rest of the data is in. Check the errors below.': '其余数据已同步完成，请查看下方错误信息。',
  'Everything else is in.': '其余数据已全部同步。',
  "Today's write budget is used up; history continues after 00:00 UTC.": '今日写入配额已用完，历史回溯将在 00:00 UTC 后继续。',
  'Search engine crawler requests': '搜索引擎爬虫请求',
  'AI citations': 'AI 引用',
  'CSV import': 'CSV 导入',
  'App Store public feeds': 'App Store 公开榜单',

  // Settings: Stored Data & CSV Import
  'What your database holds for each site. History is kept for as long as you want.':
    '当前数据库为各站点保存的数据覆盖范围，历史数据将持久留存。',
  'Data coverage': '数据覆盖范围',
  'No data stored yet': '尚未存储数据',
  'Coverage appears after the first sync.': '首次同步完成后将显示数据覆盖范围。',
  'Import AI citations': '导入 AI 引用数据',
  'Bing Webmaster Tools → AI Performance → Export (CSV)': 'Bing Webmaster Tools → AI Performance → 导出（CSV）',
  'Optional. Adds the “Cited” step to the GEO funnel.': '可选。导入后将在 GEO 漏斗中启用「被引用」阶段。',
  'Date for rows without one': '无日期行的默认日期',
  'Choose a CSV file': '选择 CSV 文件',
  'or drop it here': '或拖放到此处',
  Import: '导入',
  'Importing…': '导入中…',
  'The file is sent only to your own Worker.': '文件仅发送至你自己的 Worker 实例。',
  'Import failed': '导入失败',
  'rows imported': '已导入行',
  skipped: '已跳过',
  'new or changed': '新增或更新',
  'The CSV is larger than 5 MB. Export a shorter date range.': 'CSV 文件超过 5 MB，请导出更短的时间范围。',

  // Settings: Setup Checks
  'What this deployment has set up. Run the checks again after you change a secret or an Access setting.':
    '当前部署的各项配置状态。修改密钥或 Access 策略后请重新运行检查。',
  'Run checks again': '重新检查',
  'All OK': '全部正常',
  OK: '正常',
  Check: '需检查',
  Fix: '需修复',
  Skipped: '已跳过',
  Access: '访问控制',
  'Cloudflare Access protects the dashboard and the MCP endpoint.': 'Cloudflare Access 用于保护控制台与 MCP 接口。',
  Configuration: '密钥配置',
  'Worker Secrets: credentials for each source.': 'Worker Secrets：各数据源的访问凭据。',
  Connections: '数据源连通性',
  'Live calls to each source with the configured credentials.': '使用已配置的凭据对各数据源发起实时连通测试。',
  'The scheduled sync and how far it has come.': '定时同步任务及其当前进度。',

  // Settings: Alerts
  'Get notified when something needs you.': '在出现需要关注的情况时及时接收通知。',
  'Add channel': '添加渠道',
  'Adding…': '添加中…',
  'Channel type': '渠道类型',
  'Webhook URL': 'Webhook 地址',
  'Channel added. Send a test to check it.': '渠道已添加，可发送测试消息验证连通性。',
  'Test sent.': '测试通知已发送。',
  'Echobell notified nobody. Check that you subscribe to the channel.': 'Echobell 未通知到任何订阅者，请检查你是否已订阅该频道。',
  'That did not work': '操作未成功',
  Test: '测试',
  'Sending…': '发送中…',
  'From secret': '来自密钥',
  'Set in the ALERT_WEBHOOK_URL Worker secret; change it there.': '由 Worker 密钥 ALERT_WEBHOOK_URL 配置，请前往该处修改。',
  'No channels yet': '暂未配置告警渠道',
  'Send alerts to any webhook, or to your phone with Echobell.': '可将告警发送到任意 Webhook，或通过 Echobell 推送到手机。',
  'Sent when a sync keeps failing, Searchkeep locks, weekly clicks drop 30%, or an app gets a 1–2★ review.':
    '当同步持续失败、Searchkeep 被锁定、周点击量下跌 30% 或应用收到 1–2★ 差评时发送告警。',

  // Settings: MCP / AI Clients
  'Connect an AI client': '连接 AI 客户端',
  'Any MCP client with Streamable HTTP and OAuth: Claude, Claude Code, Cursor and others':
    '支持任何具备 Streamable HTTP 与 OAuth 能力的 MCP 客户端：Claude、Claude Code、Cursor 等',
  'MCP endpoint': 'MCP 端点地址',
  'In Claude (web, desktop and mobile): Settings → Connectors → Add custom connector, with this URL.':
    '在 Claude（网页版、桌面端、移动端）中：设置 → 连接器 → 添加自定义连接器，填入此 URL。',
  'Cursor (~/.cursor/mcp.json) and other clients configured with JSON': 'Cursor（~/.cursor/mcp.json）及其他使用 JSON 配置的客户端',
  'Then run': '然后在 Claude Code 中运行',

  // Share Dialog & Share Nudge
  'Share your numbers': '分享数据卡片',
  Metric: '指标',
  'Image shape': '图片比例',
  Wide: '宽屏',
  Square: '方形',
  'Image theme': '图片主题',
  'Show name': '显示名称',
  'Show exact numbers': '显示具体数值',
  'Only growth can be shown without the numbers': '仅在存在增长幅度时支持隐藏具体数值',
  'Made in your browser. Nothing is uploaded.': '卡片在本地浏览器生成，不会上传任何数据。',
  Download: '下载',
  'Copy image': '复制图片',
  'Post on X': '发布到 X',
  'Share…': '分享…',
  'Share it': '去分享',
  'Hide for a month': '30 天内不再提示',
  'Image copied. Paste it anywhere.': '图片已复制，可直接粘贴使用。',
  'This browser did not allow copying. Download the image instead.': '当前浏览器不支持复制图片，请改为下载。',
  'Image saved.': '图片已保存。',
  'The image could not be made.': '无法生成图片。',
  'Sharing failed. Copy or download the image instead.': '分享失败，请改为复制或下载图片。',
  'Image copied. Paste it into your post on X.': '图片已复制，请粘贴到你的 X 帖子中。',
  'Image saved. Add it to your post on X.': '图片已保存，请添加到你的 X 帖子中。',
  'X is open, but the image could not be made.': '已打开 X，但图片生成失败。',

  // Locked Screen
  Locked: '已锁定',
  'Sync paused until every check passes': '在所有检查通过前同步已暂停',
  'Readiness checks': '就绪检查',
  'Configuration problems': '配置问题',
  'Check again': '重新检查',
  'Checking…': '检查中…',
  'Setup guide': '配置指南',
  'Enable Managed OAuth': '开启 Managed OAuth',
  'Tighten your Access policy': '收紧 Access 访问策略',
  'Put Searchkeep behind Cloudflare Access': '请为 Searchkeep 启用 Cloudflare Access',
  'Open Cloudflare Zero Trust and go to Access → Applications.': '打开 Cloudflare Zero Trust，进入 Access → Applications。',
  'Turn on Managed OAuth (it enables dynamic client registration and PKCE for MCP clients) and save.':
    '开启 Managed OAuth（为 MCP 客户端启用动态客户端注册与 PKCE）并保存。',
  'Come back here and select Check again.': '返回本页并点击「重新检查」。',
  'Change the Allow policy to include only specific email addresses: avoid "Everyone", public email domains such as gmail.com, and broad groups.':
    '将 Allow 策略修改为仅允许特定邮箱地址：避免使用 "Everyone"、gmail.com 等公共邮箱域名或过宽的用户组。',
  'Save the policy, then select Check again.': '保存策略后，点击「重新检查」。',
  'Copy its Application Audience (AUD) tag and your team domain into the ACCESS_AUD and ACCESS_TEAM_DOMAIN secrets of the Worker.':
    '将其 Application Audience (AUD) 标签与团队域名分别填入 Worker 的 ACCESS_AUD 和 ACCESS_TEAM_DOMAIN 密钥。',
  'Reload this page through the Access login.': '通过 Access 登录后重新加载本页面。',

  // Setup checks common server-returned labels & details
  'Access team domain and AUD are set as secrets': '已将 Access 团队域名与 AUD 配置为密钥',
  'Request carries a valid Access JWT': '请求携带有效的 Access JWT',
  'Managed OAuth is enabled on the Access application': 'Access 应用已开启 Managed OAuth',
  'Access policy only allows specific people': 'Access 策略仅允许特定人员访问',
  'At least one site or app is configured': '已至少配置一个站点或应用',
  'CLOUDFLARE_ACCOUNT_ID is set': '已配置 CLOUDFLARE_ACCOUNT_ID',
  'CLOUDFLARE_API_TOKEN is set': '已配置 CLOUDFLARE_API_TOKEN',
  'Search Console credentials (GSC_CLIENT_EMAIL, GSC_PRIVATE_KEY)': 'Search Console 凭据（GSC_CLIENT_EMAIL、GSC_PRIVATE_KEY）',
  'Bing Webmaster Tools API key (BING_API_KEY)': 'Bing Webmaster Tools API 密钥（BING_API_KEY）',
  'App Store Connect credentials (ASC_ISSUER_ID, ASC_KEY_ID, ASC_PRIVATE_KEY)':
    'App Store Connect 凭据（ASC_ISSUER_ID、ASC_KEY_ID、ASC_PRIVATE_KEY）',
  'Google Play credentials (PLAY_CLIENT_EMAIL, PLAY_PRIVATE_KEY)': 'Google Play 凭据（PLAY_CLIENT_EMAIL、PLAY_PRIVATE_KEY）',
  'Apple Ads (APPLE_ADS_CLIENT_ID, APPLE_ADS_TEAM_ID, APPLE_ADS_KEY_ID, APPLE_ADS_PRIVATE_KEY; optional)':
    'Apple Ads（APPLE_ADS_CLIENT_ID、APPLE_ADS_TEAM_ID、APPLE_ADS_KEY_ID、APPLE_ADS_PRIVATE_KEY；可选）',
  'No site has bingSiteUrl.': '暂无站点配置 bingSiteUrl。',
  'Set all three secrets.': '请完整配置这三个密钥。',
  'Search Console is not configured for this site.': '此站点尚未配置 Search Console。',
  'Writes to external systems': '外部系统写入权限',
  'Most recent sync': '最近一次同步',
  'Initial sync and history': '首次同步与历史回溯',
  'Everything is synced; new days arrive with the daily increments.': '数据已全部同步，后续将按日增量更新。',
  'Off. Add a channel in Settings → Alerts.': '未开启。可在「设置 → 告警通知」中添加渠道。',
  'No sync has run yet. Trigger one from the dashboard or with POST /api/sync.':
    '尚未执行过同步，可在控制台点击立即同步或调用 POST /api/sync。',

  // Index coverage common Google states
  'Submitted and indexed': '已提交并编入索引',
  'Crawled - currently not indexed': '已抓取 - 尚未编入索引',
  'Discovered - currently not indexed': '已发现 - 尚未编入索引',
  'Duplicate, Google chose different canonical than user': '重复网页，Google 选择的规范网址与用户不同',
  'Alternate page with proper canonical tag': '含正确规范标记的备用网页',
  'Page with redirect': '重定向网页',
  'Not found (404)': '未找到（404）',
  'Soft 404': '软 404',
  'Excluded by ‘noindex’ tag': '因包含 noindex 标记而被排除',

  // Common dataset notes returned by API
  'Google hides anonymized (rare) queries, so totals grouped by query are lower than site totals.':
    'Google 会隐藏匿名（低频）查询词，因此按查询词汇总的总数低于全站总计。',
  'AI referrals are Web Analytics page loads whose referrer host is a known AI assistant. Many assistants strip referrers, so this undercounts.':
    'AI 引荐数据统计来源域名为已知 AI 助手的 Web Analytics 页面加载量。许多 AI 助手会移除 Referrer，因此实际数值可能偏低。',
  'Compares the last 4 weeks with the best earlier 4-week window and requires a downward trend since that peak.':
    '将最近 4 周与此前表现最佳的 4 周窗口进行对比，且要求自峰值以来呈持续下滑趋势。',
  'potentialExtraClicks assumes a benchmark CTR for position 3; treat it as a ranking signal, not a forecast.':
    '潜在新增点击量按排名第 3 的基准 CTR 估算，请将其作为优先级排序参考而非精确预测。',
  "Expected CTR is the median CTR of this site's queries at the same rounded position (benchmark curve when fewer than 8 samples). Low CTR often means a weak title/snippet, a SERP feature above you, or mismatched intent.":
    '预期 CTR 取本站同取整排名查询词的中位数（样本少于 8 个时采用行业基准曲线）。CTR 偏低通常意味着标题/摘要不够吸引人、上方存在 SERP 特性，或搜索意图不匹配。',
  'Search terms come from Google Play (store performance by traffic source). The App Store does not report search terms.':
    '搜索词数据来自 Google Play（按流量来源统计的商店表现）。App Store 不提供搜索词报告。',
  'Terms with few visitors are grouped by Google under "Other" and are not listed separately.':
    '访客较少的搜索词会被 Google 归入“其他”中，不单独列出。',
  "No impressions from Google's AI Overviews or AI Mode in this range (Search Console has them from 2026-05-18; a new deployment backfills them over its first syncs).":
    '该时间范围内暂无 Google AI Overviews 或 AI Mode 展示（Search Console 自 2026-05-18 起提供该数据，新部署会在首次同步期间逐步回溯）。',

  // Common API / Sync status pills
  ok: '正常',
  partial: '部分完成',
  running: '运行中',
  error: '失败',
  'just now': '刚刚',
  'on the next run': '下次运行时',
};

/** Context-specific overrides for short words whose Chinese wording depends on UI context. */
const CONTEXT_OVERRIDES: Record<NonNullable<TranslateOptions['context']>, Record<string, string>> = {
  dimension: {
    Appearance: '搜索外观',
    Branded: '品牌分类',
  },
  pill: {
    new: '新增',
    lost: '流失',
  },
  default: {},
};

const MONTH_MAP: Record<string, string> = {
  Jan: '1月',
  Feb: '2月',
  Mar: '3月',
  Apr: '4月',
  May: '5月',
  Jun: '6月',
  Jul: '7月',
  Aug: '8月',
  Sep: '9月',
  Oct: '10月',
  Nov: '11月',
  Dec: '12月',
};

function formatZhDate(month: string, day: string, year?: string): string {
  const m = MONTH_MAP[month] ?? month;
  return year ? `${year}年${m}${day}日` : `${m}${day}日`;
}

function formatZhRange(raw: string): string {
  // "Oct 4 – 31, 2026"
  let m = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}) – (\d{1,2}), (\d{4})$/.exec(raw);
  if (m) return `${m[4]}年${MONTH_MAP[m[1]!]!}${m[2]}日 – ${m[3]}日`;
  // "Sep 6 – Oct 3, 2026"
  m =
    /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}) – (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/.exec(
      raw,
    );
  if (m) return `${m[5]}年${MONTH_MAP[m[1]!]!}${m[2]}日 – ${MONTH_MAP[m[3]!]!}${m[4]}日`;
  // "Dec 1, 2025 – Jan 4, 2026"
  m =
    /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4}) – (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/.exec(
      raw,
    );
  if (m) return `${formatZhDate(m[1]!, m[2]!, m[3])} – ${formatZhDate(m[4]!, m[5]!, m[6])}`;
  // "Oct 4, 2026"
  m = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/.exec(raw);
  if (m) return formatZhDate(m[1]!, m[2]!, m[3]);
  return raw;
}

function translateWhenClause(clause: string): string {
  if (clause === 'on the next run') return '下次运行时';
  let m = /^at (\d{2}:\d{2}) UTC$/.exec(clause);
  if (m) return `于 ${m[1]} UTC`;
  m = /^on (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{2}:\d{2}) UTC$/.exec(clause);
  if (m) return `于 ${MONTH_MAP[m[1]!]!}${m[2]}日 ${m[3]} UTC`;
  return clause;
}

function translateTimeAgo(raw: string): string {
  if (raw === 'just now') return '刚刚';
  let m = /^(\d+) min ago$/.exec(raw);
  if (m) return `${m[1]} 分钟前`;
  m = /^(\d+) h ago$/.exec(raw);
  if (m) return `${m[1]} 小时前`;
  m = /^(\d+) days? ago$/.exec(raw);
  if (m) return `${m[1]} 天前`;
  return raw;
}

/** Parameterized regex templates for dynamic UI strings. */
export const PATTERN_TRANSLATIONS: PatternRule[] = [
  // Document titles: "Overview · Searchkeep"
  {
    pattern: /^(.+) · Searchkeep$/,
    replace: (_, title) => {
      const zh = EXACT_TRANSLATIONS[title] ?? title;
      return `${zh} · Searchkeep`;
    },
  },
  // Range comparisons: "Oct 4 – 31, 2026 · vs Sep 6 – Oct 3, 2026"
  {
    pattern: /^(.+) · vs (.+)$/,
    replace: (_, a, b) => `${formatZhRange(a)} · 对比 ${formatZhRange(b)}`,
  },
  // Web Vitals meta header: "Web Vitals: Oct 4 – 31, 2026"
  {
    pattern: /^Web Vitals: (.+)$/,
    replace: (_, r) => `Web Vitals：${formatZhRange(r)}`,
  },
  // Standalone date ranges (meta headers, button labels)
  {
    pattern:
      /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}(?:, \d{4})? – (?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) )?\d{1,2}, \d{4}$/,
    replace: (full) => formatZhRange(full),
  },
  // "Week of Oct 4, 2026"
  {
    pattern: /^Week of (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/,
    replace: (_, mo, d, y) => `${formatZhDate(mo, d, y)}当周`,
  },
  // Sync & progress phrases
  {
    pattern: /^([\d,]+) rows written$/,
    replace: (_, n) => `已写入 ${n} 行`,
  },
  {
    pattern: /^in ([\d.]+) s$/,
    replace: (_, s) => `耗时 ${s} 秒`,
  },
  {
    pattern: /^in (\d+) min$/,
    replace: (_, m) => `耗时 ${m} 分钟`,
  },
  {
    pattern: /^(\d+) tasks?$/,
    replace: (_, n) => `${n} 个任务`,
  },
  {
    pattern: /^Latest days: (\d+) of (\d+) sites$/,
    replace: (_, n, m) => `近期数据：${n} / ${m} 个站点`,
  },
  {
    pattern: /^Latest days are in for (\d+) of (\d+) sites$/,
    replace: (_, n, m) => `已完成 ${n} / ${m} 个站点的近期数据`,
  },
  {
    pattern: /^History (\d+)%$/,
    replace: (_, pct) => `历史回溯 ${pct}%`,
  },
  {
    pattern: /^Synced (just now|\d+ min ago|\d+ h ago|\d+ days? ago)$/,
    replace: (_, ago) => `已同步 · ${translateTimeAgo(ago)}`,
  },
  {
    pattern: /^(\d+) datasets? failing$/,
    replace: (_, n) => `${n} 个数据集同步失败`,
  },
  {
    pattern: /^(\d+) datasets? failed$/,
    replace: (_, n) => `${n} 个数据集失败`,
  },
  {
    pattern: /^(.+) paused \(rate limited\)$/,
    replace: (_, src) => `${src} 已暂停（触发限流）`,
  },
  {
    pattern: /^Failed; retrying (.+)$/,
    replace: (_, w) => `失败，将于${translateWhenClause(w)}重试`,
  },
  {
    pattern: /^Blocked by Bing, retrying (.+)$/,
    replace: (_, w) => `被 Bing 拦截，将于${translateWhenClause(w)}重试`,
  },
  {
    pattern: /^Paused, resumes (.+)$/,
    replace: (_, w) => `已暂停，将于${translateWhenClause(w)}恢复`,
  },
  {
    pattern: /^Since (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/,
    replace: (_, mo, d, y) => `自 ${formatZhDate(mo, d, y)} 起`,
  },
  {
    pattern: /^Back to (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4}) · (\d+)%$/,
    replace: (_, mo, d, y, pct) => `已回溯至 ${formatZhDate(mo, d, y)} · ${pct}%`,
  },
  {
    pattern: /^(\d+) of (\d+) reports$/,
    replace: (_, n, m) => `已完成 ${n} / ${m} 份报告`,
  },
  {
    pattern: /^\/ (\d+) sites$/,
    replace: (_, n) => `/ ${n} 个站点`,
  },
  {
    pattern: /^\/ (\d+) apps$/,
    replace: (_, n) => `/ ${n} 个应用`,
  },
  {
    pattern: /^Getting (.+) ready$/,
    replace: (_, domain) => `正在准备 ${domain}`,
  },
  {
    pattern: /^Syncing the latest days for (.+)$/,
    replace: (_, domain) => `正在同步 ${domain} 的近期数据`,
  },
  {
    pattern: /^(.+): latest days are in, older history is still syncing$/,
    replace: (_, domain) => `${domain}：近期数据已就绪，历史数据仍在同步`,
  },
  {
    pattern: /^(.+): some data could not be synced$/,
    replace: (_, domain) => `${domain}：部分数据同步失败`,
  },
  {
    pattern: /^(.+): synced, except for a paused source$/,
    replace: (_, domain) => `${domain}：除已暂停的数据源外均已同步`,
  },
  {
    pattern: /^Data for (.+) is on its way$/,
    replace: (_, domain) => `${domain} 的数据正在同步中`,
  },
  {
    pattern: /^Last run (ok|partial|running|error), ([\d,]+) rows(?:\. (.*))?$/,
    replace: (_, st, rows, msg) => {
      const zhStatus = EXACT_TRANSLATIONS[st] ?? st;
      return msg ? `上次运行：${zhStatus}，写入 ${rows} 行。${msg}` : `上次运行：${zhStatus}，写入 ${rows} 行`;
    },
  },
  {
    pattern: /^Show all ([\d,]+) rows$/,
    replace: (_, n) => `展开全部 ${n} 行`,
  },
  {
    pattern: /^Show all (\d+) sites$/,
    replace: (_, n) => `展开全部 ${n} 个站点`,
  },
  // Setup checks badges & filters
  {
    pattern: /^(\d+) to fix · (\d+) to check$/,
    replace: (_, a, b) => `${a} 项待修复 · ${b} 项待检查`,
  },
  {
    pattern: /^(\d+) to fix$/,
    replace: (_, n) => `${n} 项待修复`,
  },
  {
    pattern: /^(\d+) to check$/,
    replace: (_, n) => `${n} 项待检查`,
  },
  {
    pattern: /^All (\d+)$/,
    replace: (_, n) => `全部 ${n}`,
  },
  {
    pattern: /^To fix or check (\d+)$/,
    replace: (_, n) => `待修复或检查 ${n}`,
  },
  // Alerts delivery status
  {
    pattern: /^(Delivered|Failed) (just now|\d+ min ago|\d+ h ago|\d+ days? ago)$/,
    replace: (_, status, ago) => `${status === 'Delivered' ? '已送达' : '发送失败'} · ${translateTimeAgo(ago)}`,
  },
  // Relative time alone (e.g., sync runs table)
  {
    pattern: /^(\d+) min ago$/,
    replace: (_, m) => `${m} 分钟前`,
  },
  {
    pattern: /^(\d+) h ago$/,
    replace: (_, h) => `${h} 小时前`,
  },
  {
    pattern: /^(\d+) days? ago$/,
    replace: (_, d) => `${d} 天前`,
  },
  // Counts & subtitles
  {
    pattern: /^([\d,]+) rows$/,
    replace: (_, n) => `共 ${n} 行`,
  },
  {
    pattern: /^([\d,]+) requests in this range$/,
    replace: (_, n) => `该范围内共 ${n} 次请求`,
  },
  {
    pattern: /^([\d,]+) requests · Googlebot, Bingbot and others$/,
    replace: (_, n) => `共 ${n} 次请求 · Googlebot、Bingbot 等`,
  },
  {
    pattern: /^([\d,]+) requests$/,
    replace: (_, n) => `共 ${n} 次请求`,
  },
  {
    pattern: /^([\d,]+\+?) pages with activity in at least one step$/,
    replace: (_, n) => `${n} 个至少在任一阶段有活动的页面`,
  },
  {
    pattern: /^([\d,]+) of ([\d,]+) sitemap URLs indexed$/,
    replace: (_, a, b) => `站点地图中 ${a} / ${b} 个 URL 已收录`,
  },
  {
    pattern: /^([\d,]+) (indexed|not indexed|with errors|not inspected yet)$/,
    replace: (_, n, label) => {
      const map: Record<string, string> = {
        indexed: '已收录',
        'not indexed': '未收录',
        'with errors': '有错误',
        'not inspected yet': '尚未检查',
      };
      return `${n} ${map[label] ?? label}`;
    },
  },
  {
    pattern: /^(\d+) (good|needs improvement|poor)$/,
    replace: (_, n, label) => {
      const map: Record<string, string> = {
        good: '良好',
        'needs improvement': '待改进',
        poor: '较差',
      };
      return `${n} ${map[label] ?? label}`;
    },
  },
  {
    pattern: /^Good ≤ (.+) · Poor > (.+)$/,
    replace: (_, a, b) => `良好 ≤ ${a} · 较差 > ${b}`,
  },
  {
    pattern: /^(\d+) notes about this data$/,
    replace: (_, n) => `${n} 条数据说明`,
  },
  {
    pattern: /^(\d+) (error|errors|warning|warnings)$/,
    replace: (_, n, kind) => `${n} 个${kind.startsWith('e') ? '错误' : '警告'}`,
  },
  {
    pattern: /^Last (\d+) weeks$/,
    replace: (_, n) => `最近 ${n} 周`,
  },
  {
    pattern: /^Last (\d+) days$/,
    replace: (_, n) => `最近 ${n} 天`,
  },
  {
    pattern: /^from ([\d,]+)$/,
    replace: (_, n) => `原 ${n}`,
  },
  {
    pattern: /^vs (.+)$/,
    replace: (_, v) => `上期 ${v}`,
  },
  {
    pattern: /^at the start: (.+)$/,
    replace: (_, v) => `期初：${v}`,
  },
  {
    pattern: /^pos ([\d.]+)$/,
    replace: (_, p) => `排名 ${p}`,
  },
  {
    pattern: /^([\d,]+) clicks?$/,
    replace: (_, n) => `${n} 次点击`,
  },
  {
    pattern: /^([\d,]+) impressions · ([\d,]+) clicks · (\d+) pages$/,
    replace: (_, imp, clk, pg) => `${imp} 次展示 · ${clk} 次点击 · ${pg} 个页面`,
  },
  {
    pattern: /^Position ([\d.]+)–([\d.]+) · at least ([\d,]+) impressions$/,
    replace: (_, a, b, imp) => `排名 ${a}–${b} · 展示量不少于 ${imp}`,
  },
  {
    pattern: /^At least ([\d,]+) impressions · CTR below (\d+)% of expected$/,
    replace: (_, imp, pct) => `展示量不少于 ${imp} · CTR 低于预期值的 ${pct}%`,
  },
  {
    pattern: /^(.+) · (\d+) complete weeks$/,
    replace: (_, r, w) => `${formatZhRange(r)} · ${w} 个完整周`,
  },
  {
    pattern: /^Peak from week of (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4}) · −([\d.]+) clicks\/wk$/,
    replace: (_, mo, d, y, lost) => `峰值在 ${formatZhDate(mo, d, y)}当周 · 每周流失 ${lost} 次点击`,
  },
  {
    pattern: /^No query sits between position ([\d.]+) and ([\d.]+) with at least ([\d,]+) impressions\. Try a longer range\.$/,
    replace: (_, a, b, imp) => `暂无排名介于 ${a} 至 ${b} 且展示量不少于 ${imp} 的查询词，请尝试更长的时间范围。`,
  },
  {
    pattern: /^No query splits its impressions across two or more pages with at least (\d+)% each\.$/,
    replace: (_, pct) => `未发现展示量被两个及以上页面各占至少 ${pct}% 的查询词。`,
  },
  {
    pattern: /^Every query with at least ([\d,]+) impressions earns at least (\d+)% of its expected CTR\.$/,
    replace: (_, imp, pct) => `所有展示量不少于 ${imp} 的查询词，其 CTR 均达到预期值的 ${pct}% 以上。`,
  },
  {
    pattern: /^No page with at least ([\d.]+) clicks a week at its peak has dropped (\d+)% or more\.$/,
    replace: (_, minClk, pct) => `峰值周点击量不少于 ${minClk} 的页面中，暂无降幅达到 ${pct}% 及以上的页面。`,
  },
  {
    pattern: /^No pages match [“"](.+)[”"]$/,
    replace: (_, q) => `没有匹配“${q}”的页面`,
  },
  {
    pattern: /^(\d+) heavily crawled pages? (?:has|have) never been cited\.$/,
    replace: (_, n) => `有 ${n} 个被高频抓取的页面从未被引用。`,
  },
  {
    pattern: /^Filled (\d+) fields? from your connected accounts\. Check them before saving\.$/,
    replace: (_, n) => `已从已连接账号自动填充 ${n} 个字段，请在保存前核对。`,
  },
  {
    pattern: /^Added (.+)\. The next sync \(within 15 minutes\) starts pulling its (?:store )?data; use Sync now to start right away\.$/,
    replace: (_, name) => `已添加 ${name}。下一次同步（15 分钟内）将开始拉取数据，也可点击「立即同步」马上开始。`,
  },
  {
    pattern: /^Saved (.+)\.$/,
    replace: (_, name) => `已保存 ${name}。`,
  },
  {
    pattern: /^Removed (.+)\.$/,
    replace: (_, name) => `已移除 ${name}。`,
  },
  {
    pattern: /^Start App Store reports for (.+)$/,
    replace: (_, name) => `为 ${name} 启动 App Store 报告`,
  },
  {
    pattern: /^Your app's place in Apple's top 100 charts, checked (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/,
    replace: (_, mo, d) => `应用在 Apple Top 100 榜单中的排名，检查于 ${formatZhDate(mo, d)}`,
  },
  {
    pattern: /^averaging ([\d.]+)★$/,
    replace: (_, n) => `平均 ${n}★`,
  },
  {
    pattern: /^([\d,]+) page views · ([\d.]+%|—)( · .+)?$/,
    replace: (_, pv, conv, paid) => `${pv} 次页面浏览 · 转化率 ${conv}${paid ?? ''}`,
  },
  {
    pattern: /^Revenue and usage · ([A-Z]{3})$/,
    replace: (_, cur) => `营收与使用情况 · ${cur}`,
  },
  {
    pattern: /^Revenue · ([A-Z]{3})$/,
    replace: (_, cur) => `营收 · ${cur}`,
  },
  {
    pattern: /^(.+) vs the previous period\. Worth showing off\?$/,
    replace: (_, phrase) => {
      const map: Record<string, string> = {
        'clicks from Google Search': 'Google 搜索点击量',
        'impressions on Google Search': 'Google 搜索展示量',
        'clicks from Bing': 'Bing 点击量',
        'impressions on Bing': 'Bing 展示量',
        'first-time downloads on the App Store': 'App Store 首次下载量',
        'impressions on the App Store': 'App Store 展示量',
        'new users from Google Play': 'Google Play 新增用户',
        'store listing visitors on Google Play': 'Google Play 商店访客',
      };
      return `${map[phrase] ?? phrase}（对比上一周期），值得分享一下吗？`;
    },
  },
  {
    pattern: /^([\d,]+) ratings · all countries, (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/,
    replace: (_, n, mo, d) => `${n} 条评分 · 全部国家/地区，${formatZhDate(mo, d)}`,
  },
  {
    pattern: /^all countries, (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/,
    replace: (_, mo, d) => `全部国家/地区，${formatZhDate(mo, d)}`,
  },
  {
    pattern:
      /^Imported AI citation data ends on (\d{4}-\d{2}-\d{2}), before the window does \((\d{4}-\d{2}-\d{2})\): that step is short for the last days\.$/,
    replace: (_, a, b) => `已导入的 AI 引用数据截止于 ${a}，早于当前统计窗口结束日期（${b}），因此最后几天的该阶段数据不完整。`,
  },
  {
    pattern: /^Edit (.+)$/,
    replace: (_, name) => `编辑 ${name}`,
  },
  {
    pattern: /^Remove (.+)$/,
    replace: (_, name) => `移除 ${name}`,
  },
  {
    pattern: /^pages?$/,
    replace: () => '个页面',
  },
];

/** Preserves technical tokens, numbers, URLs, domains and emails untouched. */
export function isProtectedValue(text: string): boolean {
  const s = text.trim();
  if (!s) return true;
  // Pure numbers, deltas, percentages, currency, durations, star ratings, dashes, ranks
  if (/^[+\-−]?\d[\d.,]*(\s?(%|pp|ms|s|m|h|k|M|B|KB|MB|★))?$/.test(s)) return true;
  if (/^([$€£¥]\s?[\d.,]+[kMB]?|[\d.,]+\s?[A-Z]{3})$/.test(s)) return true;
  if (/^(\d+h\s\d+m|\d+m\s\d+s|#\d+|[↑↓]\d+|[★☆]+|—|·|-)$/.test(s)) return true;
  // URLs, paths, GSC properties
  if (/^(https?:\/\/|\/|sc-domain:)/i.test(s)) return true;
  // Emails
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return true;
  // Bare domains & reverse-DNS package names (e.g. example.com, com.example.app)
  if (/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(s)) return true;
  // Technical acronyms & product brand names (exact single tokens)
  if (
    /^(GSC|Bing|Cloudflare|MCP|OAuth|CTR|CWV|LCP|INP|CLS|D1|JWT|API|CSV|JSON|HTTP|HTTPS|UTC|PKCE|ANR|DNS|URL|URLs|UTM|AI|GEO|SEO|HTML|CSS|ID|Searchkeep|Google|Google Search Console|Bing Webmaster Tools|App Store|Google Play|App Store Connect|ChatGPT|Claude|Claude Code|Cursor|Echobell|Web Analytics|LCP p75|INP p75|CLS p75|dev)$/i.test(
      s,
    )
  ) {
    return true;
  }
  return false;
}

function normalizeQuotes(s: string): string {
  return s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
}

const NORMALIZED_EXACT = new Map<string, string>(
  Object.entries(EXACT_TRANSLATIONS).map(([k, v]) => [normalizeQuotes(k).replace(/\s+/g, ' '), v]),
);

/**
 * Translates an English UI string to Simplified Chinese while preserving leading/trailing whitespace.
 * Returns the original string unchanged if no allowlisted translation applies.
 */
export function translateText(raw: string, opts: TranslateOptions = {}): string {
  const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
  if (!match) return raw;
  const [, lead, core, trail] = match;
  if (!core || isProtectedValue(core)) return raw;

  const ctx = opts.context ?? 'default';
  const ctxMap = CONTEXT_OVERRIDES[ctx];
  if (ctxMap && core in ctxMap) {
    return `${lead}${ctxMap[core]!}${trail}`;
  }

  if (core in EXACT_TRANSLATIONS) {
    return `${lead}${EXACT_TRANSLATIONS[core]!}${trail}`;
  }

  const normalized = normalizeQuotes(core).replace(/\s+/g, ' ');
  const normalizedHit = NORMALIZED_EXACT.get(normalized);
  if (normalizedHit !== undefined) {
    return `${lead}${normalizedHit}${trail}`;
  }

  for (const rule of PATTERN_TRANSLATIONS) {
    const m = rule.pattern.exec(core);
    if (m) {
      const translated = rule.replace(...m);
      if (translated !== core) return `${lead}${translated}${trail}`;
    }
  }

  return raw;
}
