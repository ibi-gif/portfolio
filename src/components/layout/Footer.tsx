import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-linear-to-b from-transparent to-harbour/80 px-[clamp(1.25rem,5vw,5rem)] pb-8 pt-16">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 text-sm">
        <p>
          {profile.name}, {profile.positioning.toLowerCase().replace(/^ai/, "AI")}
        </p>
        <a href="#" className="link">
          Back to top
        </a>
      </div>
    </footer>
  );
}
