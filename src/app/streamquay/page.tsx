import {
  Apple,
  ArrowUpRight,
  Coffee,
  Download,
  Github,
  ListVideo,
  MessageCircleMore,
  Monitor,
  Music2,
  PanelsTopLeft,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClickableImage } from "@/components/ImagePreview";
import icon from "./icon.png";
import { getLatestRelease, repo } from "./release";

export const revalidate = 600;

export const metadata: Metadata = {
  title: { absolute: "StreamQuay · 开源桌面视频下载工具" },
  description:
    "在 macOS 和 Windows 上下载 HLS、X 公开推文、微信视频号和抖音视频，预览并保存为 MP4。",
};

const features = [
  {
    Icon: ListVideo,
    title: "粘贴分享链接",
    text: "下载 X 公开推文中的视频和 GIF，或直接粘贴微信视频号链接、抖音分享文字。",
  },
  {
    Icon: SlidersHorizontal,
    title: "预览 HLS 视频",
    text: "打开 M3U8 清单，查看时长和切片，选择清晰度和独立音轨，合并导出为 MP4。",
  },
  {
    Icon: PanelsTopLeft,
    title: "同时管理多个任务",
    text: "逐个查看下载速度和进度，随时暂停、继续或重试。下载完成后，直接在应用内播放。",
  },
];

const tile =
  "absolute hidden size-16 place-items-center rounded-2xl border border-white/15 bg-[#111] text-3xl lg:grid";
const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors";

export default async function StreamQuayPage() {
  const release = await getLatestRelease();
  return (
    <div
      lang="zh-CN"
      className="min-h-screen overflow-clip bg-black px-5 text-zinc-50 antialiased"
    >
      <header className="mx-auto flex h-18 max-w-6xl items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-1 font-semibold tracking-tight sm:text-lg"
        >
          <Image src={icon} alt="" width={38} height={38} />
          StreamQuay
        </a>
        <nav className="flex items-center gap-3 text-xs whitespace-nowrap text-zinc-400 sm:gap-7 sm:text-sm">
          <Link href="/" className="hover:text-white">
            AI Note
          </Link>
          <a
            href={`${repo}#readme`}
            className="hidden hover:text-white sm:block"
          >
            使用说明
          </a>
          <a href={repo} className="flex items-center gap-2 hover:text-white">
            <Github size={17} aria-hidden />
            GitHub
          </a>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl">
        <section id="top" className="relative pt-16 text-center sm:pt-24">
          <div aria-hidden="true">
            <span
              className={`${tile} top-20 left-[10%] -rotate-12 font-bold text-sky-400`}
            >
              <span className="text-xl">HLS</span>
            </span>
            <span className={`${tile} top-72 left-[3%] rotate-12`}>𝕏</span>
            <span className={`${tile} top-24 right-[9%] rotate-12`}>
              <Music2
                size={32}
                strokeWidth={3}
                className="drop-shadow-[2px_2px_0_#ff2855] drop-shadow-[-2px_-2px_0_#00eeee]"
              />
            </span>
            <span
              className={`${tile} top-72 right-[3%] -rotate-12 text-emerald-400`}
            >
              <MessageCircleMore size={34} />
            </span>
          </div>
          <h1 className="text-[clamp(2.7rem,9vw,6.5rem)] leading-none font-semibold tracking-[-0.07em]">
            StreamQuay
          </h1>
          <p className="mt-6 text-[clamp(1.25rem,6.3vw,2.25rem)] font-semibold tracking-tight">
            把喜欢的视频，存到本地。
          </p>
          <p className="mx-auto mt-4 max-w-xl text-balance leading-relaxed text-zinc-400 sm:text-lg">
            开源桌面视频下载工具，支持 HLS、X 公开推文、微信视频号和抖音。
          </p>
          <div className="mx-auto mt-8 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <a
              className={`${button} bg-white text-black hover:bg-zinc-200`}
              href={release.mac}
            >
              <Apple size={18} aria-hidden />
              下载 macOS 版 · Apple 芯片
            </a>
            <a
              className={`${button} border border-white/20 bg-zinc-900 hover:bg-zinc-800`}
              href={release.windows}
            >
              <Monitor size={18} aria-hidden />
              下载 Windows 版 · x64
            </a>
          </div>
          <a
            href={`${repo}/releases`}
            className="mt-5 inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white"
          >
            {release.version && `${release.version} · `}查看所有版本{" "}
            <ArrowUpRight size={15} aria-hidden />
          </a>
          <div className="relative isolate mt-10 sm:mt-14">
            <div
              aria-hidden="true"
              className="absolute inset-x-[12%] top-8 -z-10 h-1/2 rounded-full bg-indigo-500/30 blur-[90px]"
            />
            <ClickableImage
              src="/projects/streamquay/preview.png"
              width={2320}
              height={1480}
              className="ring-1 ring-white/20"
              alt="StreamQuay 示例任务列表、HLS 切片进度与视频预览"
            />
          </div>
        </section>
        <section
          aria-label="功能介绍"
          className="grid gap-10 py-16 sm:py-24 md:grid-cols-3"
        >
          {features.map(({ Icon, title, text }) => (
            <div key={title}>
              <Icon className="mb-4 text-indigo-400" aria-hidden />
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-3 leading-7 text-zinc-400">{text}</p>
            </div>
          ))}
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-sm text-zinc-400">
        <a href={`${repo}#readme`} className="hover:text-white">
          StreamQuay · 使用说明 ↗
        </a>
        <button
          type="button"
          popoverTarget="coffee"
          className="flex min-h-11 cursor-pointer items-center gap-2 transition-colors hover:text-white focus-visible:text-white"
        >
          <Coffee size={16} aria-hidden />
          请我喝杯咖啡
        </button>
        <div
          id="coffee"
          popover="auto"
          role="dialog"
          aria-labelledby="coffee-title"
          className="fixed inset-0 m-auto max-h-[90dvh] w-[min(22rem,92vw)] overflow-y-auto rounded-2xl border border-white/15 bg-zinc-950 p-6 text-center text-zinc-100 shadow-2xl backdrop:bg-black/70"
        >
          <button
            type="button"
            popoverTarget="coffee"
            popoverTargetAction="hide"
            aria-label="关闭赞赏码"
            className="absolute top-1 right-1 grid size-11 cursor-pointer place-items-center text-zinc-400 hover:text-white"
          >
            <X size={18} aria-hidden />
          </button>
          <Coffee className="mx-auto text-indigo-400" aria-hidden />
          <h2 id="coffee-title" className="mt-3 text-lg font-semibold">
            请我喝杯咖啡
          </h2>
          <p className="mt-2 text-balance leading-6 text-zinc-400">
            如果 StreamQuay 帮你省了点时间，欢迎请我喝杯咖啡。谢谢你的支持！
          </p>
          <div className="relative mx-auto my-5 aspect-square w-full max-w-56 overflow-hidden rounded-xl bg-white">
            {/* 原图中的赞赏码为 504px 正方形，顶部距边缘 189px。 */}
            <Image
              src="/projects/streamquay/coffee.jpg"
              alt="微信赞赏码"
              width={1210}
              height={1210}
              unoptimized
              className="absolute -top-[37.5%] left-1/2 w-[240.08%] max-w-none -translate-x-1/2"
            />
          </div>
          <p className="text-zinc-400">微信扫码或长按保存图片</p>
        </div>
        <div className="flex gap-5">
          <a
            href={release.portable}
            className="flex items-center gap-2 hover:text-white"
          >
            <Download size={16} aria-hidden />
            Windows x64 便携版
          </a>
          <a href={release.zip} className="hover:text-white">
            Windows x64 ZIP
          </a>
        </div>
      </footer>
    </div>
  );
}
