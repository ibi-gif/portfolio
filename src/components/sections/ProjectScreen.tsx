import type { CSSProperties, JSX } from "react";

/**
 * Drawn previews for projects that don't have screenshots yet. They are
 * labelled as illustrations so nobody mistakes them for real captures.
 * Once a project has a screenshot, set `image` on it in data/projects.ts
 * and the screenshot is shown instead.
 */

const size = (cqw: number): CSSProperties => ({ fontSize: `${cqw}cqw` });

function Bar({ w, tone = "bg-white/20", h = "h-[0.9cqw]" }: { w: string; tone?: string; h?: string }) {
  return <span className={`block rounded-full ${h} ${tone}`} style={{ width: w }} />;
}

function RagScreen() {
  return (
    <div className="flex h-full bg-[#0b1630] text-foam">
      <aside className="w-[27%] border-r border-white/10 p-[2.2cqw]">
        <p className="font-semibold" style={size(1.5)}>
          Knowledge base
        </p>
        <ul className="mt-[2cqw] space-y-[1.4cqw]">
          {["78%", "62%", "70%", "54%", "66%"].map((w, i) => (
            <li key={i} className="flex items-center gap-[1cqw]">
              <span className="h-[2.2cqw] w-[1.8cqw] rounded-[0.3cqw] bg-aqua/70" />
              <Bar w={w} />
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex flex-1 flex-col p-[2.4cqw]">
        <p className="font-semibold" style={size(1.6)}>
          Ask your documents
        </p>
        <div className="mt-[2.4cqw] flex flex-1 flex-col gap-[2cqw]">
          <div className="ml-auto w-[48%] space-y-[0.9cqw] rounded-[1cqw] bg-noon p-[1.6cqw]">
            <Bar w="90%" tone="bg-white/70" />
            <Bar w="60%" tone="bg-white/70" />
          </div>
          <div className="w-[68%] space-y-[0.9cqw] rounded-[1cqw] bg-white/[0.07] p-[1.6cqw]">
            <Bar w="95%" />
            <Bar w="88%" />
            <Bar w="72%" />
            <div className="flex gap-[1cqw] pt-[0.8cqw]">
              {["Source 1", "Source 2"].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-aqua/50 px-[1.2cqw] py-[0.3cqw] text-aqua"
                  style={size(1.1)}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-[2cqw] flex items-center justify-between rounded-[0.8cqw] bg-white/[0.07] px-[1.6cqw] py-[1.2cqw]">
          <Bar w="40%" tone="bg-white/15" />
          <span className="h-[2.4cqw] w-[2.4cqw] rounded-[0.5cqw] bg-lamp" />
        </div>
      </div>
    </div>
  );
}

function FullStackScreen() {
  return (
    <div className="flex h-full flex-col bg-[#eef3f8] text-harbour">
      <div className="flex items-center gap-[0.8cqw] bg-[#dde6ef] px-[1.6cqw] py-[1.1cqw]">
        {["#ff6058", "#ffbd2e", "#28c940"].map((c) => (
          <span key={c} className="h-[1.1cqw] w-[1.1cqw] rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-[1.5cqw] h-[1.9cqw] w-[40%] rounded-[0.5cqw] bg-white" />
      </div>
      <div className="grid flex-1 grid-cols-[1.4fr_1fr] gap-[2cqw] p-[2.2cqw]">
        <div className="flex flex-col gap-[1.6cqw]">
          <div className="flex items-center justify-between">
            <p className="font-semibold" style={size(1.8)}>
              Dashboard
            </p>
            <span className="h-[2.6cqw] w-[9cqw] rounded-[0.5cqw] bg-noon" />
          </div>
          <div className="grid grid-cols-3 gap-[1.2cqw]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-[0.9cqw] rounded-[0.8cqw] bg-white p-[1.3cqw] shadow-sm">
                <Bar w="50%" tone="bg-harbour/20" />
                <span className="block h-[2.4cqw] w-[60%] rounded-[0.4cqw] bg-noon/80" />
              </div>
            ))}
          </div>
          <div className="flex-1 space-y-[1.2cqw] rounded-[0.8cqw] bg-white p-[1.6cqw] shadow-sm">
            {["85%", "70%", "92%", "64%"].map((w, i) => (
              <div key={i} className="flex items-center gap-[1.2cqw]">
                <span className="h-[1.8cqw] w-[1.8cqw] rounded-full bg-aqua" />
                <Bar w={w} tone="bg-harbour/15" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[0.8cqw] bg-harbour p-[1.8cqw] font-mono text-aqua" style={size(1.2)}>
          <p className="text-foam/60">React → Python API</p>
          <p className="mt-[1.4cqw] text-lamp">GET /api/data</p>
          <p className="text-foam/80">200 OK</p>
          <p className="mt-[1.2cqw] text-lamp">POST /api/data</p>
          <p className="text-foam/80">201 Created</p>
          <div className="mt-[1.6cqw] space-y-[0.9cqw]">
            <Bar w="80%" tone="bg-white/15" />
            <Bar w="60%" tone="bg-white/15" />
            <Bar w="70%" tone="bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AutomationScreen() {
  const steps = ["Trigger", "Python script", "Result"];
  return (
    <div className="flex h-full flex-col bg-[#0d2147] p-[2.6cqw] text-foam">
      <p className="font-semibold" style={size(1.6)}>
        Workflow
      </p>
      <div className="flex flex-1 items-center justify-between gap-[1.5cqw]">
        {steps.map((step, i) => (
          <div key={step} className="flex flex-1 items-center gap-[1.5cqw]">
            <div
              className={`flex-1 rounded-[1cqw] border p-[1.6cqw] ${
                i === 1 ? "border-lamp bg-lamp/15" : "border-white/20 bg-white/[0.06]"
              }`}
            >
              <p className="font-semibold" style={size(1.4)}>
                {step}
              </p>
              <div className="mt-[1cqw] space-y-[0.8cqw]">
                <Bar w="80%" />
                <Bar w="55%" />
              </div>
            </div>
            {i < steps.length - 1 && <span className="h-[0.3cqw] w-[3cqw] shrink-0 bg-aqua" />}
          </div>
        ))}
      </div>
      <div className="rounded-[0.8cqw] bg-black/35 p-[1.8cqw] font-mono" style={size(1.2)}>
        {["Task started", "Processing", "Task completed"].map((line, i) => (
          <p key={line} className={i === 2 ? "text-aqua" : "text-foam/70"}>
            <span className="text-lamp">$</span> {line}
          </p>
        ))}
      </div>
    </div>
  );
}

const SCREENS: Record<string, () => JSX.Element> = {
  "rag-system": RagScreen,
  "full-stack-web-applications": FullStackScreen,
  "workflow-automations": AutomationScreen,
};

export function ProjectScreen({ slug, title }: { slug: string; title: string }) {
  const Screen = SCREENS[slug] ?? FullStackScreen;
  return (
    <div className="relative h-full w-full [container-type:inline-size]" role="img" aria-label={`Illustration of ${title}`}>
      <Screen />
      <span
        className="absolute bottom-[1.4cqw] right-[1.4cqw] rounded-full bg-harbour/70 px-[1.2cqw] py-[0.3cqw] text-foam/80"
        style={size(1.05)}
      >
        Illustration
      </span>
    </div>
  );
}
