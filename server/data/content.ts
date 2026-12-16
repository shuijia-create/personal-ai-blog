import type { BlogPost, Profile, Project } from '../../types/content'

export const profile: Profile = {
  name: '税嘉',
  title: '前端开发工程师',
  location: '四川',
  summary:
    '5 年多前端开发经验。主要用 Vue 和 TypeScript 开发企业后台与企微侧边栏，也做微信原生小程序和 uni-app 跨端应用。',
  avatar: '/avatar.png',
  metrics: [
    { value: '5+', label: '年前端经验', detail: '2021 年开始从事前端开发' },
    { value: 'Vue', label: '企业应用', detail: 'Vue 2 / Vue 3、TypeScript、Element Plus、Vant' },
    { value: '微信', label: '原生小程序', detail: '直播课程、消息订阅、移动运营工具' }
  ],
  highlights: [
    '微信小程序 · 手机号授权与开课提醒',
    '企微侧边栏 · 会话切换与订单查询',
    '企业后台 · 素材审核与版本追溯',
    '桌面客户端 · 应用通信与自动更新'
  ],
  skills: [
    {
      name: 'Vue 工程',
      items: ['Vue 2 / 3', 'TypeScript', 'Vite', 'Pinia', 'Vue Router', 'Element Plus', 'Vant', 'qiankun']
    },
    {
      name: '小程序与 H5',
      items: ['微信原生小程序', 'uni-app', 'WXML / WXSS', '订阅消息', '企业微信 JS-SDK', '移动端适配']
    },
    {
      name: '桌面客户端',
      items: ['Electron', 'IPC', 'electron-builder', 'NSIS', '自动更新']
    },
    {
      name: '全栈实践',
      items: ['Nuxt 4', 'Nitro', 'Prisma', 'MySQL', 'Redis', 'Zod', 'RBAC']
    }
  ],
  focusAreas: [
    {
      id: 'mini-program',
      label: '微信小程序',
      title: '把授权放到用户需要的操作上',
      summary: '以直播课为例，浏览课程、预约提醒和进入直播间是三个不同的操作。每一步都要根据登录、订阅和开课状态决定下一步。',
      proof: [
        '区分课程卡片和预约按钮的点击事件，避免预约时误跳详情页',
        '手机号授权后提示用户继续订阅，预约登记成功后再更新按钮',
        '已订阅的用户可直接查看预约结果，避免重复请求订阅'
      ]
    },
    {
      id: 'cross-end',
      label: '企微侧边栏',
      title: '让订单始终对应当前会话',
      summary: '客服快速切换会话时，上一次查询可能更晚返回。订单列表要同时识别当前学员和筛选条件。',
      proof: [
        '切换会话时清除上一位学员的数据，身份不完整时暂停查询',
        '忽略旧请求返回的数据，切换筛选条件后从第一页重新加载',
        '区分查询失败和确实没有订单，翻页失败时保留列表并支持重试'
      ]
    },
    {
      id: 'frontend',
      label: '企业后台',
      title: '让统计结果能追溯到对应的素材版本',
      summary: '审核人员从统计表打开一条历史申请时，需要看到提交当时的内容。素材后续可能已被修改。',
      proof: [
        '使用组织树选择部门或成员，点击查询后应用筛选条件',
        '按申请权限显示详情入口，按版本加载素材内容和历史记录',
        '固定分页区域，让长表格滚动时也能切换页码'
      ]
    },
    {
      id: 'fullstack',
      label: 'Nuxt 全栈',
      title: '从菜单权限到单条工单的访问控制',
      summary: '在个人工单项目中，把能否进入页面、查看某张工单和执行某个操作分开判断。',
      proof: [
        '服务端通过 Redis Session 恢复登录状态，前端按角色展示菜单和按钮',
        '结合部门和经办人限制列表与详情可见范围',
        '接单、提交结果、退回和关闭前，服务端再次检查操作权限与当前状态'
      ]
    }
  ],
  timeline: [
    {
      period: '2026',
      title: '原生小程序与企微侧边栏',
      description: '开发课程提醒和移动运营工具，处理授权回调、列表分页和快速切换会话时的数据更新。',
      items: ['微信原生开发', 'TypeScript', 'Vue 3']
    },
    {
      period: '2022 – 2025',
      title: '企业后台与桌面客户端',
      description: '从后台组件和接口联调扩展到主子应用通信、客户端更新与 Windows 打包。',
      items: ['Vue', 'Electron', 'IPC']
    },
    {
      period: '2021 – 2022',
      title: '订单与售后管理',
      description: '开发订单、售后和实时消息页面，封装表单、弹窗与状态展示组件。',
      items: ['JavaScript', 'H5', 'WebSocket']
    }
  ],
  socials: [
    { label: 'Email', href: 'mailto:1078620612@qq.com' },
    { label: 'GitHub', href: 'https://github.com/shuijia-create' }
  ],
  experience: [
    {
      company: '成都先生科技',
      role: '前端开发工程师',
      period: '2022.03 — 至今',
      points: [
        '开发微信原生小程序，负责直播课预约、开课提醒和运营端的渠道管理。',
        '开发企微侧边栏的学员和订单模块，解决快速切换会话时旧订单覆盖新列表的问题。',
        '开发 CRM 素材审核统计，支持按部门和成员筛选、按版本回看送审内容。',
        '参与 Electron 客户端通信、自动更新与打包，分离微前端的测试和生产配置。'
      ]
    },
    {
      company: '成都山莓科技公司',
      role: '前端开发工程师',
      period: '2021.01 — 2022.01',
      points: [
        '开发后台管理系统和移动 H5 页面，与后端联调订单、售后和实时消息模块。',
        '参与搭建项目框架，将列表查询、表单和弹窗等重复交互封装为公共组件。'
      ]
    }
  ],
  education: {
    school: '南充职业技术学院',
    major: '计算机应用技术',
    degree: '专科',
    period: '2017.09 — 2020.09'
  }
}

export const projects: Project[] = [
  {
    id: 'live-course-mini-program',
    name: '直播课程预约小程序',
    role: '微信原生开发',
    category: '微信小程序',
    year: '2026',
    status: '业务项目',
    summary: '学员从首页或课程详情预约开课提醒，开播后可从课程卡片进入直播间。',
    stack: ['TypeScript', 'WXML', 'WXSS', '订阅消息'],
    impact: [
      '拆分课程浏览和预约授权，点击卡片查看详情，点击预约按钮处理手机号授权。',
      '根据登录和订阅状态切换按钮，预约成功后同步对应课程的提醒状态。'
    ],
    detail: [
      '首次预约时，手机号授权和微信订阅需要分步完成。授权后提示用户再次点击预约，收到订阅许可并登记成功后才显示“已订阅”。',
      '已预约的学员再次点击时直接查看预约结果。课程卡片根据开播状态决定是否展示直播间入口。'
    ]
  },
  {
    id: 'enterprise-wechat-sidebar',
    name: '企业微信学员服务侧边栏',
    role: 'Vue 前端开发',
    category: '企业微信',
    year: '2024 – 2026',
    status: '业务项目',
    summary: '客服在聊天窗口内查看学员资料、服务记录、订单和直播参与情况。',
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'Vant', '企微 JS-SDK'],
    impact: [
      '处理登录过期和授权回跳，保留原页面的访问参数，让客服能继续之前的操作。',
      '切换学员或订单来源时忽略旧请求的结果，避免慢响应覆盖当前列表。'
    ],
    detail: [
      '会话切换后先清空旧订单，确认当前学员身份后再查询。筛选条件变化时重置页码，翻页失败时保留已加载的数据和重试入口。',
      '用回归测试覆盖授权回跳、切换学员时响应乱序、分页失败后重试等场景。'
    ]
  },
  {
    id: 'operations-mini-program',
    name: '渠道运营小程序',
    role: '微信原生开发',
    category: '微信小程序',
    year: '2026',
    status: '业务项目',
    summary: '运营人员可以在手机上按渠道和分组查找二维码与推广链接，批量维护选中项。',
    stack: ['TypeScript', 'WXML', 'WXSS', 'scroll-view'],
    impact: [
      '开发渠道搜索、分组选择和批量操作，加载下一页时保留已勾选的记录。',
      '区分首次加载、下拉刷新和触底加载，避免重复请求和刷新时列表闪烁。'
    ],
    detail: [
      '用记录 ID 维护选中集合，分页追加后重新计算选中状态。更换查询条件时清空旧选择，避免把上次搜索的记录带入本次操作。',
      '提交前增加二次确认，操作完成返回列表时刷新数据并退出批量模式。'
    ]
  },
  {
    id: 'mini-program-h5',
    name: '小程序与 H5 订单中心',
    role: 'uni-app 跨端开发',
    category: '微信小程序',
    year: '2026',
    status: '业务项目',
    summary: '在微信小程序和 H5 中开发订单列表、详情、收货地址与支付结果页面。',
    stack: ['uni-app', 'Vue 3', 'JavaScript', 'H5'],
    impact: [
      '封装登录请求，根据订单状态展示继续支付、修改地址和删除等操作。',
      '从地址选择页返回时同步选中地址，刷新订单列表和各状态下的订单数量。'
    ],
    detail: [
      '用页面加载事件读取入口参数，在页面重新显示时更新订单。删除订单前弹窗确认，操作后同步列表和标签数量。'
    ]
  },
  {
    id: 'b-admin-workbench',
    name: 'CRM 素材审核与统计后台',
    role: 'Vue 前端开发',
    category: '企业后台',
    year: '2026',
    status: '业务项目',
    summary: '从部门统计表逐级查看成员的提交与审核记录，追溯每次申请对应的素材版本。',
    stack: ['Vue 3', 'Element Plus', 'Pinia', 'Axios'],
    impact: [
      '接入组织树，支持按部门、成员和日期查询，统一统计表与明细的筛选条件。',
      '按权限展示申请详情入口，按版本加载历史内容，避免把最新版当作送审版本。'
    ],
    detail: [
      '将筛选项编辑和执行查询分开，点击查询后才应用部门条件。表格随内容区调整高度，分页始终保留在底部。'
    ]
  },
  {
    id: 'electron-live-client',
    name: '直播桌面客户端',
    role: 'Electron 前端开发',
    category: '桌面客户端',
    year: '2023 – 2024',
    status: '业务项目',
    summary: '参与 Vue 直播子应用与 Electron 主应用的集成，支持多窗口通信和客户端升级。',
    stack: ['Electron', 'Vue 3', 'IPC', 'electron-builder', 'NSIS'],
    impact: [
      '参与定义主应用与子应用间的消息格式，联调多窗口下的消息传递。',
      '参与自动更新和 Windows 安装包制作，处理更新异常提示与版本配置。'
    ],
    detail: [
      '围绕窗口打开、消息接收和窗口关闭检查通信时机。发布时核对安装包版本和更新源，排查不同环境下的更新问题。'
    ]
  },
  {
    id: 'nuxt-admin-fullstack',
    name: '工单管理与 AI 草稿助手',
    role: 'Nuxt 全栈开发',
    category: '个人实践',
    year: '2026',
    status: '个人项目',
    sourceUrl: 'https://github.com/shuijia-create/vue3-nuxt-learning/tree/master/vue3%2Bnuxt%E5%90%8E%E5%8F%B0',
    summary: '实现工单创建、接单、提交结果、退回和确认关闭，支持从问题描述生成待确认的草稿。',
    stack: ['Nuxt 4', 'TypeScript', 'Prisma', 'MySQL', 'Redis', 'Zod'],
    impact: [
      '用 Redis 管理会话，服务端按角色、部门与经办人限制工单访问。',
      '接入通义千问，用 Zod 校验草稿字段，用户确认后再创建工单。'
    ],
    detail: [
      '将生成草稿和创建工单设为两个独立操作。草稿列出缺失信息，用户确认后才创建工单，并可在详情中回看 AI 建议。',
      '未配置模型时使用明确标注的本地示例，便于独立调试工单流程。'
    ]
  },
  {
    id: 'dify-rag-support',
    name: 'Dify 知识库问答原型',
    role: 'AI 应用接入',
    category: '个人实践',
    year: '2026',
    status: '个人项目',
    summary: '用 Dify Chatflow 串联文档检索和客服问答，在 Vue 页面逐段展示回答。',
    stack: ['Vue 3', 'Flask', 'Dify', 'RAG', 'SSE'],
    impact: [
      '将用户问题和知识库检索结果交给模型，限定回答所依据的资料范围。',
      '解析 SSE 文本片段，在页面逐段展示回答，处理接口错误与空响应。'
    ],
    detail: [
      '将知识检索、回答生成和前端展示拆开调试，分别检查是否检索到资料、返回的事件类型以及页面上的文本拼接结果。'
    ]
  }
]

export const posts: BlogPost[] = [
  {
    slug: 'wechat-sidebar-practice',
    title: '企业微信侧边栏项目里我主要做什么',
    excerpt:
      '侧边栏项目不只是移动端页面，还要处理企业微信环境、客户信息、业务跳转、文件预览、移动端适配和接口联调。',
    date: '2026-06-12',
    readMinutes: 4,
    tags: ['企业微信', 'Vue3', '跨端业务'],
    body: [
      '企业微信侧边栏的核心不是做一个普通 H5 页面，而是在企业微信容器里把客户、学员、订单、直播、通知等业务信息组织成可操作页面。',
      '这类项目会涉及环境识别、登录态、页面跳转、接口异常、移动端适配、OSS 上传、PDF 预览和视频预览。前端需要把端侧能力边界和业务流程一起考虑。',
      '我在项目里主要负责页面开发、接口联调、公共组件封装和兼容处理。比如弹窗、日历、Tab、选择器、客户详情、消息内容等组件都需要考虑复用和维护。',
      '对外展示这类公司项目时，重点应该讲技术职责、模块类型和实现思路，不公开内部接口、客户数据和敏感业务规则。'
    ]
  },
  {
    slug: 'nuxt-admin-auth-rbac',
    title: 'Nuxt 后台项目里的登录、Session 和 RBAC',
    excerpt:
      '用 Nuxt 4 做后台时，我把页面、API client、server/api、service、Prisma 和 Redis Session 拆成清晰链路。',
    date: '2026-06-10',
    readMinutes: 5,
    tags: ['Nuxt', 'RBAC', '后台系统'],
    body: [
      'Nuxt 后台项目让我把前端页面和后端接口放在同一个 TypeScript 项目里练习，适合补齐登录、权限、接口分层和数据库访问的完整理解。',
      '登录链路不是只在前端存一个变量，而是后端校验账号密码，写入 Redis Session 和 httpOnly cookie，再通过 /api/me 返回当前用户、菜单路由和按钮权限。',
      'RBAC 可以先理解成角色权限控制。用户拥有角色，角色绑定权限，权限再决定能看到哪些菜单、访问哪些页面、点击哪些按钮。',
      '工单模块按 pages -> composables -> API client -> server/api -> services -> Prisma 分层，页面只处理交互，真正业务规则放在 service 层。'
    ]
  },
  {
    slug: 'enterprise-frontend-practice',
    title: '企业项目中的前端工程实践',
    excerpt:
      '长期业务项目里，前端不仅是还原页面，还要处理权限、状态、异常、兼容、组件复用和交付节奏。',
    date: '2026-06-08',
    readMinutes: 4,
    tags: ['前端工程', '企业项目', 'Vue'],
    body: [
      '企业项目的前端工作不只是把页面写出来，还要把权限、接口、异常提示、空状态、加载状态和多端兼容一起考虑清楚。',
      '后台系统里最常见的是列表、表单、弹窗、审批、文件上传和状态流转。这些模块看起来普通，但稳定性和一致性很重要。',
      '我在项目中会优先封装请求层、通用表格、表单项、业务状态和权限判断，让后续页面开发更快，也更容易维护。',
      '对于不能公开展示的公司项目，作品集里保留技术职责和实现思路，避免暴露内部客户、接口、数据和业务细节。'
    ]
  },
  {
    slug: 'electron-client-notes',
    title: 'Electron 客户端项目需要注意什么',
    excerpt:
      'Electron 项目比普通 Web 多了主进程、渲染进程、IPC、自动更新、安装包和本地环境差异。',
    date: '2026-06-06',
    readMinutes: 3,
    tags: ['Electron', '桌面客户端', 'Vue'],
    body: [
      'Electron 项目对前端来说是一种跨端能力补充。页面仍然可以用 Vue 写，但运行环境、通信方式、打包发布和异常处理都和普通浏览器不同。',
      '主应用与子应用通信时，需要约定消息格式、调用时机和错误反馈。否则页面能打开，但真正联动时会出现状态不同步或异常难排查的问题。',
      '自动更新和安装包输出要关注版本号、更新源、安装路径、权限和用户侧提示。桌面端发布之后，问题排查不能只看浏览器控制台。',
      '这段经历能说明我不只做普通后台页面，也接触过桌面客户端里的工程问题。'
    ]
  },
  {
    slug: 'dify-rag-notes',
    title: 'Dify + RAG 智能客服到底做了什么',
    excerpt:
      '知识库不是魔法，核心是文档切分、向量检索、引用来源和只基于资料回答。',
    date: '2026-06-04',
    readMinutes: 5,
    tags: ['Dify', 'RAG', '智能客服'],
    body: [
      'RAG 的核心流程是把文档切成小块，生成 Embedding，用户提问时先检索相关片段，再把片段交给 LLM 组织回答。',
      '智能客服场景最重要的是边界：不知道就说不知道，回答要基于知识库，不要自己编售后政策。',
      'Dify 的好处是把知识库、检索节点、LLM 节点和 API 调用都产品化了，适合先建立整体理解。',
      '真正开发时，还要关心前端怎么展示检索来源、接口失败怎么提示、流式输出怎么停止，以及同一个用户的会话如何延续。'
    ]
  }
]
