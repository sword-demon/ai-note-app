import type { Metadata } from "next";
import { ProjectsShowcase } from "./components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "GitHub 作品集",
  description:
    "sword-demon (wxvirus) 个人开源作品集：覆盖 AI Agent 后端、桌面音视频、离散制造 MES、企业级 RBAC 与可复用技能。",
};

export default function ProjectsPage() {
  return <ProjectsShowcase />;
}
