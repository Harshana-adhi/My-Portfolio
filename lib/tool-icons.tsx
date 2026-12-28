import { Rocket } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { SiAndroidstudio, SiClaude, SiCloudflare, SiCursor, SiFigma, SiGit, SiGithub, SiPostman, SiRender, SiVercel } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

// [logo, brand colour]. No colour means the logo follows the text colour.
const icons: Record<string, [ComponentType<SVGProps<SVGSVGElement>>, string?]> = {
  Figma: [SiFigma, "#f24e1e"],
  "VS Code": [VscVscode, "#2f9ae0"],
  "Android Studio": [SiAndroidstudio, "#3ddc84"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub],
  Postman: [SiPostman, "#ff6c37"],
  Vercel: [SiVercel],
  Render: [SiRender],
  Cloudflare: [SiCloudflare, "#f38020"],
  Claude: [SiClaude, "#d97757"],
  // No brand logo for Antigravity in the icon set.
  Antigravity: [Rocket, "#8ab4f8"],
  Cursor: [SiCursor],
};

export const toolColor = (name: string) => icons[name]?.[1];

export function ToolIcon({ name }: { name: string }) {
  const match = icons[name];
  if (!match) return null;
  const [Glyph, color] = match;
  return <Glyph width={22} height={22} style={{ color }} aria-hidden />;
}
