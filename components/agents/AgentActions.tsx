"use client";

import { useState } from "react";
import { Send, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { TextInput } from "@/components/forms/NewAgentWizard/Field";
import type { Agent } from "@/lib/types";

export default function AgentActions({ agent }: { agent: Agent }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSend() {
    if (!message.trim()) return;
    setSending(true);
    await fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        agentId: agent.id,
        category: "agent_update",
        title: agent.name,
        message: message.trim(),
      }),
    });
    setSending(false);
    setSent(true);
    setMessage("");
    setTimeout(() => {
      setSent(false);
      setOpen(false);
    }, 1200);
  }

  if (!open) {
    return (
      <Button variant="secondary" onClick={() => setOpen(true)}>
        <Send className="h-3.5 w-3.5" />
        Post update
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <TextInput
        autoFocus
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="What should this agent report to Discord?"
        className="w-64"
      />
      <Button onClick={handleSend} disabled={sending || !message.trim()}>
        {sent ? "Sent" : sending ? "Sending…" : "Send"}
      </Button>
      <button onClick={() => setOpen(false)} className="text-[var(--color-text-dim)] hover:text-[var(--color-text-primary)]">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
