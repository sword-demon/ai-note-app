"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GITHUB_PROFILE_URL, HERO_NAV_LINKS, REPOS } from "../data/repos";

function EqualizerBars() {
  return (
    <span aria-hidden="true" className="flex h-3.5 w-4 items-end gap-[2px]">
      <span className="h-1.5 w-[3px] bg-[#1ed760]" />
      <span className="h-3.5 w-[3px] bg-[#1ed760]" />
      <span className="h-2.5 w-[3px] bg-[#1ed760]" />
    </span>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function ProjectsShowcase() {
  const [activeId, setActiveId] = useState(REPOS[0].id);
  const activeRepo = REPOS.find((r) => r.id === activeId) ?? REPOS[0];

  return (
    <div
      lang="zh-CN"
      className="flex w-full flex-col bg-[#121212] text-white antialiased selection:bg-[#1db954] selection:text-black"
    >
      {/* Hero: Inset photograph, crossing wordmark */}
      <section className="relative w-full overflow-hidden bg-[#121212] lg:h-[900px]">
        {/* Left 47% inset portrait photograph */}
        <div className="relative mx-4 mt-4 h-[380px] overflow-hidden rounded-lg shadow-[0_16px_56px_rgb(0_0_0/0.7)] sm:h-[480px] lg:absolute lg:inset-y-5 lg:left-5 lg:m-0 lg:h-auto lg:w-[45.5%] lg:max-w-[656px]">
          <Image
            src="/projects/hero-aurora.jpg"
            alt="暗夜雪原与绿色极光"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Top-right navigation aligned with AI Note layout.shared.tsx */}
        <nav
          aria-label="站点快速导航"
          className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-5 pt-6 lg:absolute lg:top-8 lg:right-8 lg:justify-end lg:gap-7 lg:p-0"
        >
          <div className="flex flex-wrap items-center gap-5 lg:gap-7">
            {HERO_NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[15px] font-bold text-[#a7a7a7] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1db954] px-6 text-[14px] font-bold text-black transition-transform hover:scale-[1.03] hover:bg-[#1ed760]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </nav>

        {/* Right half supporting sentence */}
        <div className="relative z-10 px-5 pt-10 pb-8 lg:absolute lg:top-[330px] lg:right-8 lg:left-[47%] lg:flex lg:justify-center lg:p-0">
          <div className="w-full max-w-[460px]">
            <p className="text-[22px] leading-[1.42] font-bold tracking-tight text-white sm:text-[26px]">
              五座独立开源仓库，覆盖 AI Agent 后端、桌面音视频、离散制造
              MES、企业级 RBAC 与可复用技能。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[#a7a7a7] lg:mt-8">
              <span>AI Note · /projects</span>
              <span>wxvirus · 苏州</span>
              <span className="tabular-nums">5 个精选仓库 / 137 公开项目</span>
            </div>
          </div>
        </div>

        {/* Crossing lowercase wordmark overlapping lower-right of photograph */}
        <h1 className="pointer-events-none relative z-10 px-5 pb-8 text-right text-[56px] leading-[0.88] font-black tracking-[-0.045em] text-white mix-blend-difference sm:text-[88px] lg:absolute lg:right-8 lg:bottom-8 lg:p-0 xl:text-[128px]">
          sword-demon
        </h1>
      </section>

      {/* Section 1: Work — 38/62 split stage with interactive repository index */}
      <section
        id="work"
        className="grid w-full bg-[#121212] lg:min-h-[900px] lg:grid-cols-[minmax(380px,38%)_1fr]"
      >
        {/* Left 38% column: display heading at top, index anchored to bottom */}
        <div className="flex flex-col justify-between gap-10 px-6 pt-12 pb-10 lg:px-8">
          <div>
            <h2 className="text-[52px] leading-[0.98] font-black tracking-[-0.04em] text-white sm:text-[64px] xl:text-[76px]">
              开源
              <br />
              作品集
            </h2>
            <p className="mt-6 max-w-[360px] text-[16px] leading-[1.6] text-[#a7a7a7]">
              点击下方仓库名称，在右侧舞台切换查看项目架构、核心能力与真实交付规格。
            </p>
          </div>

          {/* Interactive 5-repo index */}
          <div
            className="flex flex-col gap-1"
            role="tablist"
            aria-label="开源仓库列表"
          >
            {REPOS.map((repo) => {
              const isActive = repo.id === activeRepo.id;
              return (
                <button
                  key={repo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(repo.id)}
                  className={`group flex h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] px-3 text-left transition-colors ${
                    isActive
                      ? "bg-[#1f1f1f] text-white"
                      : "text-[#a7a7a7] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {isActive ? (
                      <EqualizerBars />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-4 text-[13px] text-[#a7a7a7]"
                      >
                        ·
                      </span>
                    )}
                    <span
                      className={`truncate text-[18px] tracking-tight sm:text-[21px] ${
                        isActive ? "font-extrabold text-white" : "font-semibold"
                      }`}
                    >
                      {repo.name}
                    </span>
                  </span>
                  <span className="shrink-0 text-[13px] text-[#a7a7a7] sm:text-[14px]">
                    {repo.language} · {repo.domain}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 62% full-bleed stage showing active repository */}
        <div
          role="tabpanel"
          aria-label={activeRepo.name}
          className="relative min-h-[600px] w-full overflow-hidden bg-[#181818] lg:min-h-[900px]"
        >
          <Image
            src={activeRepo.image}
            alt={activeRepo.imageAlt}
            fill
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15" />

          <div className="relative z-10 flex h-full min-h-[600px] flex-col justify-end gap-6 p-6 sm:p-8 lg:min-h-[900px] lg:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-[580px]">
                <p className="text-[14px] font-semibold text-[#a7a7a7]">
                  {activeRepo.fullName} · {activeRepo.spec}
                </p>
                <h3 className="mt-2 text-[32px] leading-[1.08] font-black tracking-[-0.03em] text-white sm:text-[44px]">
                  {activeRepo.name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-white sm:text-[16px]">
                  {activeRepo.summary}
                </p>
              </div>

              <a
                href={activeRepo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#1db954] px-7 text-[15px] font-bold text-black shadow-[0_8px_24px_rgb(0_0_0/0.5)] transition-transform hover:scale-[1.04] hover:bg-[#1ed760]"
              >
                <span>查看仓库</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3 md:gap-6">
              {activeRepo.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-[#1f1f1f]/90 p-4 shadow-[0_2px_4px_rgb(0_0_0/0.4)]"
                >
                  <p className="text-[14px] leading-[1.55] text-white">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Full-width architecture ledger breaking the split */}
      <section
        id="dossier"
        className="w-full bg-[#181818] px-6 py-16 lg:px-12 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1344px]">
          <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end lg:gap-8">
            <div>
              <h2 className="text-[28px] leading-[1.12] font-extrabold tracking-[-0.03em] text-white sm:text-[36px]">
                全部五个仓库的技术规格与架构清单
              </h2>
              <p className="mt-3 max-w-[640px] text-[16px] leading-[1.6] text-[#a7a7a7]">
                按语言栈、核心架构设计与当前交付状态横向对照，对应 AI Note 站点
                /projects 目录结构。
              </p>
            </div>
            <p className="text-[14px] text-[#a7a7a7] tabular-nums">
              Go · TypeScript · PHP · Python · 最近更新 2026-12
            </p>
          </div>

          {/* Spotify-style tracklist table: single bottom rule on header, raised hover rows */}
          <div className="w-full">
            <div className="hidden grid-cols-[44px_250px_1fr_260px_150px] items-center gap-5 border-b border-[#2a2a2a] px-4 pb-3 text-[13px] font-semibold text-[#a7a7a7] lg:grid xl:grid-cols-[44px_250px_1fr_290px_160px]">
              <span className="text-right">#</span>
              <span>仓库名称</span>
              <span>核心架构与能力边界</span>
              <span>技术栈</span>
              <span className="text-right">交付形态</span>
            </div>

            <div className="mt-2 flex flex-col gap-1">
              {REPOS.map((repo, idx) => {
                const isActive = repo.id === activeRepo.id;
                return (
                  <div
                    key={repo.id}
                    className={`relative grid grid-cols-1 items-center gap-3 rounded-[6px] px-4 py-4 transition-colors lg:grid-cols-[44px_250px_1fr_260px_150px] lg:gap-5 xl:grid-cols-[44px_250px_1fr_290px_160px] ${
                      isActive ? "bg-[#1f1f1f]" : "hover:bg-white/10"
                    }`}
                  >
                    <button
                      type="button"
                      aria-label={`在舞台中预览 ${repo.name}`}
                      onClick={() => setActiveId(repo.id)}
                      className="absolute inset-0 cursor-pointer rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1db954]"
                    />

                    <div className="hidden justify-end lg:flex">
                      {isActive ? (
                        <EqualizerBars />
                      ) : (
                        <span className="text-[14px] text-[#a7a7a7] tabular-nums">
                          {idx + 1}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3.5">
                      <Image
                        src={repo.image}
                        alt={repo.name}
                        width={44}
                        height={44}
                        className="size-11 shrink-0 rounded-[4px] object-cover shadow-[0_2px_4px_rgb(0_0_0/0.4)]"
                      />
                      <div className="min-w-0">
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="relative z-10 inline-block max-w-full truncate text-[16px] font-bold text-white hover:underline"
                        >
                          {repo.name}
                        </a>
                        <span className="block text-[13px] text-[#a7a7a7]">
                          {repo.language} · {repo.domain}
                        </span>
                      </div>
                    </div>

                    <p className="text-[15px] leading-[1.55] text-white">
                      {repo.architecture}
                    </p>

                    <p className="text-[14px] leading-[1.5] text-[#a7a7a7]">
                      {repo.stack}
                    </p>

                    <div className="flex items-center justify-between lg:block lg:text-right">
                      <span className="block text-[14px] font-semibold text-white">
                        {repo.spec.split(" · ")[0]}
                      </span>
                      <span className="block text-[13px] text-[#a7a7a7] tabular-nums">
                        {repo.updated}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Author's letter — narrow centred column with generous empty ground */}
      <section
        id="letter"
        className="flex w-full justify-center bg-[#121212] px-6 py-24 lg:py-36"
      >
        <div className="w-full max-w-[540px]">
          <div className="mb-7 flex items-center gap-3.5">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#1f1f1f] text-[15px] font-extrabold text-white shadow-[0_2px_4px_rgb(0_0_0/0.4)]">
              wx
            </div>
            <span className="text-[14px] text-[#a7a7a7]">
              来自 AI Note 作者的工程备忘
            </span>
          </div>

          <div className="flex flex-col gap-5 text-[17px] leading-[1.65] text-white">
            <p>
              这五个仓库覆盖了我近一年反复打磨的四条工程主线：用 Go 与 Eino ADK
              构建可审批、可恢复的代码学习 Agent 后端；用 Electron 与 Vue 3 把
              HLS 切片解析与 ffmpeg 导出做成开箱即用的桌面客户端。
            </p>
            <p>
              在业务系统一侧，我把离散制造的 BOM、排产、报工、质检与 MQTT
              设备采集收拢成 42 个页面的 MES 闭环，也用 GoFrame v2
              沉淀了一套同时兼容 MySQL 8 与 PostgreSQL 17 的单仓 RBAC 模板。
            </p>
            <p>
              最后一个仓库 wujie-skills 则把日常验证过的 Agent
              工作流抽象成跨平台技能包。所有项目都不追求概念演示，而是围绕真实边界、可运行脚本与清晰文档来交付。
            </p>
          </div>

          <div className="mt-10">
            <p className="text-[22px] font-bold italic text-white">wxvirus</p>
            <p className="mt-1 text-[14px] text-[#a7a7a7]">
              sword-demon · 苏州 · ai-note.wjstar.top
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Full-bleed closing photograph, text strictly on the right half */}
      <section
        id="cta"
        className="relative min-h-[540px] w-full overflow-hidden bg-black lg:h-[720px]"
      >
        <Image
          src="/projects/cta-night.jpg"
          alt="雪夜双球路灯与暗夜留白"
          fill
          sizes="100vw"
          className="object-cover brightness-[0.82]"
        />
        <div className="relative z-10 grid min-h-[540px] grid-cols-1 items-end px-6 pb-16 lg:absolute lg:inset-0 lg:min-h-0 lg:grid-cols-12 lg:px-0 lg:pb-20">
          <div className="lg:col-span-5 lg:col-start-8 lg:pr-12">
            <h2 className="text-[36px] leading-[1.12] font-extrabold tracking-[-0.03em] text-white sm:text-[48px]">
              源码全部公开，随时查阅
            </h2>
            <p className="mt-5 max-w-[420px] text-[16px] leading-[1.6] text-white sm:text-[17px]">
              五个仓库均托管在 GitHub，附带完整
              README、架构说明与本地启动步骤，也可回到 AI Note
              继续阅读相关文档与实践笔记。
            </p>
            <div className="mt-8">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#1db954] px-8 text-[15px] font-bold text-black shadow-[0_8px_24px_rgb(0_0_0/0.5)] transition-transform hover:scale-[1.04] hover:bg-[#1ed760]"
              >
                <GitHubIcon className="size-4" />
                <span>访问 sword-demon 主页</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Single quiet footer strip */}
      <footer className="flex min-h-[160px] w-full items-end bg-[#121212] px-6 pb-8 pt-12 lg:h-[220px] lg:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-4 text-[15px] md:grid-cols-[1fr_auto_1fr]">
          <span className="text-[#a7a7a7]">AI Note · 个人开源作品集</span>
          <nav
            aria-label="页脚导航"
            className="flex flex-wrap items-center gap-6 text-white"
          >
            <a href="#work" className="hover:underline">
              作品舞台
            </a>
            <a href="#dossier" className="hover:underline">
              架构清单
            </a>
            <a href="#letter" className="hover:underline">
              作者备忘
            </a>
            <Link href="/docs" className="hover:underline">
              AI Note
            </Link>
          </nav>
          <span className="text-[#a7a7a7] tabular-nums md:text-right">
            2026 · sword-demon
          </span>
        </div>
      </footer>
    </div>
  );
}
