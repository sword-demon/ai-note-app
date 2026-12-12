export interface RepoItem {
  id: string;
  name: string;
  fullName: string;
  url: string;
  language: "Go" | "TypeScript" | "PHP" | "Python";
  domain: string;
  summary: string;
  architecture: string;
  stack: string;
  spec: string;
  updated: string;
  image: string;
  imageAlt: string;
  highlights: [string, string, string];
}

export const GITHUB_PROFILE_URL = "https://github.com/sword-demon";

export const HERO_NAV_LINKS = [
  { label: "文档", href: "/docs" },
  { label: "博客", href: "/blog" },
  { label: "HN 2025", href: "/news" },
  { label: "gorm-generate", href: "/projects/gorm-generate" },
] as const;

export const REPOS: RepoItem[] = [
  {
    id: "eino-agent",
    name: "eino-agent",
    fullName: "sword-demon/eino-agent",
    url: "https://github.com/sword-demon/eino-agent",
    language: "Go",
    domain: "AI Agent 后端",
    summary:
      "基于 Eino ADK 与 Gin 的本地代码学习 Agent 后端，整合仓库只读分析、代码证据追问与数据库只读报表。",
    architecture:
      "主 Agent 编排 repo_analyzer、project_qa 与 db_report 子 Agent，通过 SQLite 持久化会话与检查点，危险命令触发审批中断与恢复。",
    stack: "Go 1.26 · Eino ADK · Gin · SQLite · SSE",
    spec: "P1 核心闭环 · 流式检查点",
    updated: "2026-12",
    image: "/projects/work-eino.jpg",
    imageAlt: "暗夜河岸与桥梁灯光倒影",
    highlights: [
      "工作区只读扫描与八节仓库结构分析报告",
      "terminal_exec 命令边界、OS 沙箱与破坏性命令审批恢复",
      "http_request 内置 SSRF 防护与域名白名单",
    ],
  },
  {
    id: "m3u8-agent",
    name: "m3u8-agent",
    fullName: "sword-demon/m3u8-agent",
    url: "https://github.com/sword-demon/m3u8-agent",
    language: "TypeScript",
    domain: "桌面音视频工具",
    summary:
      "本地 HLS 清单检查、远端预览与 MP4 导出客户端，同时支持公开 X/Twitter 推文视频断点下载。",
    architecture:
      "Electron 主进程网络桥统一代理清单、密钥与切片请求，内置 1–32 路并发调度与本地 ffmpeg 无损封装或 VideoToolbox 转码。",
    stack: "Electron · Vue 3 · TypeScript · ffmpeg · hls.js",
    spec: "v0.4.0 · MIT · macOS arm64",
    updated: "2026-12",
    image: "/projects/work-m3u8.jpg",
    imageAlt: "雨夜玻璃窗与城市车灯虚化光斑",
    highlights: [
      "完整解析 AES-128 多 Key 轮换、BYTERANGE、MAP 与 fMP4",
      "独立 Audio Rendition 自动合并与手动 Key/IV 覆盖",
      "公开推文视频多分辨率选择与 Range 断点续传",
    ],
  },
  {
    id: "mes",
    name: "mes",
    fullName: "sword-demon/mes",
    url: "https://github.com/sword-demon/mes",
    language: "PHP",
    domain: "离散制造执行系统",
    summary:
      "面向离散制造场景的轻量级 MES MVP，覆盖 BOM 工艺、派工报工、质检、库存、MQTT 设备采集与产品追溯闭环。",
    architecture:
      "Laravel 13 提供 /api/v1 REST 接口与 Sanctum 鉴权，React 19 管理端承载 42 个完整业务页面，EMQX 接入设备实时数据。",
    stack: "PHP 8.4 · Laravel 13 · React 19 · MySQL 8.4 · EMQX",
    spec: "42 个菜单页面 · 前后端分离",
    updated: "2026-12",
    image: "/projects/work-mes.jpg",
    imageAlt: "暗夜云层下的工业钢索悬索桥结构",
    highlights: [
      "10 大业务模块覆盖计划、生产执行、IPQC/OQC 与物料预警",
      "按产品 SN 正向追溯全流程，按物料批次反向定位受影响订单",
      "MQTT 实时监控、告警闭环与按设备统计 OEE 综合效率",
    ],
  },
  {
    id: "goframe-rbac-template",
    name: "goframe-rbac-template",
    fullName: "sword-demon/goframe-rbac-template",
    url: "https://github.com/sword-demon/goframe-rbac-template",
    language: "Go",
    domain: "企业级后台模板",
    summary:
      "GoFrame v2 单仓 RBAC 管理模板，提供 MySQL 8 与 PostgreSQL 17 双库支持、数据权限、字段脱敏与独立调度进程。",
    architecture:
      "基于 MonoRepo 架构拆分接口服务、独立定时任务进程 app/job 与开发期代码生成器 app/codegen，配套 Docker Compose 一键交付。",
    stack: "GoFrame v2 · Vue 3 · TypeScript · MySQL 8 / PG 17",
    spec: "v1.5 · 双数据库 · 代码生成",
    updated: "2026-12",
    image: "/projects/work-goframe.jpg",
    imageAlt: "深黑夜空下的极简几何混凝土建筑",
    highlights: [
      "按钮与 API 级权限控制、行级数据范围与敏感字段脱敏",
      "独立调度进程搭配管理后台 UI，内置字典与行政区划数据",
      "支持单表、主子表、树表与批量导入导出代码生成",
    ],
  },
  {
    id: "wujie-skills",
    name: "wujie-skills",
    fullName: "sword-demon/wujie-skills",
    url: "https://github.com/sword-demon/wujie-skills",
    language: "Python",
    domain: "Agent 技能集合",
    summary:
      "按通用 Agent Skills 规范组织的技能集合，当前内置手机壁纸生成工作流，可直接复制到多平台技能目录复用。",
    architecture:
      "串联参考图反推提示词、MiniMax image-01 生图、本地 Chrome 锁屏时间留白预览与局部迭代，内置计费确认护栏。",
    stack: "Python · Agent Skills · MiniMax · Chrome 预览",
    spec: "Claude Code / Codex / OpenCode",
    updated: "2026-12",
    image: "/projects/work-wujie.jpg",
    imageAlt: "暗夜星空与微光雪山峰顶",
    highlights: [
      "参考图只做构图与材质反推，输出 920×2040 手机比例提示词",
      "lockscreen_preview.py 自动检查锁屏时间遮挡与主体贴边",
      "无密钥残留设计，支持自配生图 API 示例与会话增量迭代",
    ],
  },
];
