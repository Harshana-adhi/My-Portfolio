import { BarChart3, Boxes, Brain, BrainCircuit, ClipboardList, Code2, Database, FileCode, MessageCircle, Puzzle, Smartphone, Users, Crown, Webhook, Workflow } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { SiAndroidstudio, SiCplusplus, SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript, SiKotlin, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiOpenjdk, SiPostgresql, SiPostman, SiPython, SiReact, SiSupabase } from "react-icons/si";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

// [icon, brand colour]. No colour means the icon follows the text colour.
const icons: Record<string, [Icon, string?]> = {
  Java: [SiOpenjdk, "#ed8b00"],
  Kotlin: [SiKotlin, "#a97bff"],
  JavaScript: [SiJavascript, "#f7df1e"],
  Python: [SiPython, "#4b8bbe"],
  SQL: [Database, "#4fb3bf"],
  "C++": [SiCplusplus, "#659ad2"],
  "React.js": [SiReact, "#61dafb"],
  "Next.js": [SiNextdotjs],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  "Express.js": [SiExpress],
  HTML: [SiHtml5, "#e34f26"],
  CSS: [SiCss, "#2f8ed6"],
  "Android development": [Smartphone, "#3ddc84"],
  "Android Studio": [SiAndroidstudio, "#3ddc84"],
  XML: [FileCode, "#f06529"],
  "Artificial intelligence": [Brain, "#a78bfa"],
  "Machine learning": [BrainCircuit, "#22d3ee"],
  "Python for AI/ML": [SiPython, "#4b8bbe"],
  "Data analysis": [BarChart3, "#f59e0b"],
  PostgreSQL: [SiPostgresql, "#699eca"],
  MySQL: [SiMysql, "#5d9bc4"],
  MongoDB: [SiMongodb, "#47a248"],
  Supabase: [SiSupabase, "#3fcf8e"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub],
  "VS Code": [Code2, "#2f9ae0"],
  Postman: [SiPostman, "#ff6c37"],
  "REST APIs": [Webhook, "#34d399"],
  "Object-oriented programming": [Boxes, "#f472b6"],
  "Database design": [Database, "#4fb3bf"],
  "REST API development": [Webhook, "#34d399"],
  "System modeling": [Workflow, "#38bdf8"],
  Leadership: [Crown, "#facc15"],
  Teamwork: [Users, "#34d399"],
  Communication: [MessageCircle, "#60a5fa"],
  "Problem solving": [Puzzle, "#f97316"],
  "Project and time management": [ClipboardList, "#a3e635"],
};

export function SkillIcon({ name }: { name: string }) {
  const match = icons[name];
  if (!match) return null;
  const [Glyph, color] = match;
  return <Glyph width={18} height={18} style={{ color }} aria-hidden />;
}
