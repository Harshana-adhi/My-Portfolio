import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="finale">
      <div className="wrap footer">
        <p className="small">© {new Date().getFullYear()} {site.name.join(" ")}</p>
        <a href="#top">Back to top<ArrowUp size={18} aria-hidden /></a>
      </div>
    </footer>
  );
}
