"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import Button from "@/components/ui/Button";

export default function DiscordTestButton({ configured }: { configured: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleTest() {
    setStatus("sending");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/discord/test", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Failed to send");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg("Network error");
    }
  }

  return (
    <div>
      <Button variant="secondary" onClick={handleTest} disabled={!configured || status === "sending"}>
        <Send className="h-3.5 w-3.5" />
        {status === "sending" ? "Sending…" : "Send test message"}
      </Button>
      {status === "sent" && <p className="mt-1.5 text-xs text-[var(--color-accent-mint)]">Sent — check your Discord channel.</p>}
      {status === "error" && <p className="mt-1.5 text-xs text-[var(--color-accent-red)]">{errorMsg}</p>}
    </div>
  );
}
