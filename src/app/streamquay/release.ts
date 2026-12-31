const project = "sword-demon/streamquay";
export const repo = `https://github.com/${project}`;
const releases = `${repo}/releases`;

async function readRelease() {
  const response = await fetch(
    `https://api.github.com/repos/${project}/releases/latest`,
    { next: { revalidate: 600 }, signal: AbortSignal.timeout(5000) },
  ).catch(() => null);

  if (response?.ok) {
    const data: {
      tag_name: string;
      assets: { browser_download_url: string }[];
    } = await response.json();
    return {
      version: data.tag_name,
      urls: data.assets.map((asset) => asset.browser_download_url),
    };
  }

  // 匿名 API 限流时，从 GitHub 发布页读取实际上传的附件。
  const latest = await fetch(`${releases}/latest`, {
    method: "HEAD",
    signal: AbortSignal.timeout(5000),
  });
  if (!latest.ok || !latest.url.startsWith(`${releases}/tag/`)) {
    throw new Error("无法定位最新 Release");
  }
  const tag = latest.url.slice(`${releases}/tag/`.length);
  const assets = await fetch(`${releases}/expanded_assets/${tag}`, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(5000),
  });
  if (!assets.ok) throw new Error(`Release 附件请求失败 (${assets.status})`);
  const html = await assets.text();
  const urls = Array.from(
    html.matchAll(/href="(\/[^"]+)"/g),
    (match) => `https://github.com${match[1]}`,
  );
  return { version: decodeURIComponent(tag), urls };
}

export async function getLatestRelease() {
  const release = await readRelease().catch((error) => {
    console.warn("StreamQuay Release 获取失败", error);
    return null;
  });
  const download = (suffix: string) =>
    release?.urls.find(
      (url) => url.startsWith(`${releases}/download/`) && url.endsWith(suffix),
    ) ?? `${releases}/latest`;

  return {
    version: release?.version,
    mac: download("-arm64.dmg"),
    windows: download("-x64-setup.exe"),
    portable: download("-x64-portable.exe"),
    zip: download("-x64.zip"),
  };
}
