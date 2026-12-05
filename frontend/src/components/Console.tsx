import { Fragment, useEffect, useRef, useState } from "react";
import type { LogEntry } from "../types";
import { cn } from "../lib/utils";
import { IconButton } from "./IconButton";
import { CopyIcon, RefreshIcon } from "./icons";

const KIND_CLASS: Record<string, string> = {
  info: "text-emerald-500/80",
  success: "text-emerald-400 font-bold",
  error: "text-red-500 font-bold",
  step: "text-emerald-300 font-semibold",
};

function timestamp() {
  const d = new Date();
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

/** One console line with plain text, no fade animation. */
function LogLine({ entry }: { entry: LogEntry }) {
  const words = String(entry.text ?? "").split(" ");
  return (
    <div className="mb-1.5 flex items-start gap-2.5 pl-4 font-mono text-[13px] leading-6">
      <span className="text-emerald-600 mt-0.5 shrink-0 text-[12px]">
        {timestamp()}
      </span>
      {entry.tag ? (
        <span
          className={cn(
            "bg-black text-emerald-400 border border-emerald-500/40 mt-0.5 shrink-0 rounded px-1.5 text-[11px]",
            KIND_CLASS[entry.kind] ?? KIND_CLASS.info,
          )}
        >
          {String(entry.tag ?? "")}
        </span>
      ) : null}
      <span className={cn(
        "min-w-0 flex-wrap break-words",
        KIND_CLASS[entry.kind] ?? KIND_CLASS.info,
      )}>
        {words.map((word, index) => (
          <Fragment key={index}>
            <span className="inline-block">{word}</span>
            {index < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </div>
  );
}

/** The console panel: header row (copy + refresh) and scroll-locked lines. */
export function Console({
  logs,
  onRefresh,
}: {
  logs: LogEntry[];
  onRefresh: () => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs.length]);

  async function copyAll() {
    try {
      const text = logs
        .map((e) => `[${timestamp()}] ${e.tag ? `[${e.tag}] ` : ""}${e.text}`)
        .join("\n");
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // clipboard can be blocked outside pywebview; ignore
    }
  }

  return (
    <section className="bg-black border border-emerald-500/50 flex h-full min-h-0 flex-col overflow-hidden rounded-sm shadow-[0_0_20px_rgba(34,197,94,0.15)]">
      {/* Header row with terminal look */}
      <div className="flex items-center justify-between border-b border-emerald-500/30 px-5 py-3 bg-black">
        <h2 className="text-emerald-500 font-mono text-[15px] font-bold tracking-widest uppercase">
          // TERMINAL_LOGS
        </h2>
        <div className="flex items-center gap-1">
          <IconButton label={copied ? "Copied" : "Copy console"} onClick={copyAll}>
            <CopyIcon className="h-[18px] w-[18px] text-emerald-500" />
          </IconButton>
          <IconButton label="Refresh device" onClick={onRefresh}>
            <RefreshIcon className="h-[18px] w-[18px] text-emerald-500" />
          </IconButton>
        </div>
      </div>
      {/* Inset output surface */}
      <div className="min-h-0 flex-1 px-3 pb-3 pt-2 bg-black">
        <div
          ref={scroller}
          className="thin-scroll bg-black h-full overflow-y-auto rounded-none py-3"
        >
          {logs.length === 0 ? (
            <div className="text-emerald-500/50 px-4 font-mono text-[13px]">
              {"> Waiting for device connection..."}
            </div>
          ) : (
            logs.map((entry, index) => <LogLine key={index} entry={entry} />)
          )}
        </div>
      </div>
    </section>
  );
}
