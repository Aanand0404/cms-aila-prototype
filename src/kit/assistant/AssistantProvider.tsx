"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRole } from "@/kit/role/RoleContext";
import type { Reply } from "./answers";

export type Message = { id: string; from: "user" | "aila"; text: string; link?: Reply["link"]; table?: Reply["table"] };
export type Conversation = { id: string; title: string; when: string; messages: Message[] };

type Ctx = {
  open: boolean;
  openPanel: () => void;
  closePanel: () => void;
  messages: Message[];
  typing: boolean;
  history: Conversation[];
  send: (text: string, answer: () => Reply) => void;
  newConversation: () => void;
  deleteConversation: () => void;
  loadConversation: (id: string) => void;
};

const AssistantCtx = createContext<Ctx | null>(null);

/** Sample past conversations so History has something to show. */
const SEED: Conversation[] = [
  { id: "h1", title: "Which contracts are awaiting signature?", when: "08/12/2026 16:42 UTC", messages: [
    { id: "h1a", from: "user", text: "Which contracts are awaiting signature?" },
    { id: "h1b", from: "aila", text: "3 contracts are awaiting signature. The oldest was issued on 21/11/2026." },
  ] },
  { id: "h2", title: "Which placements end soon?", when: "05/12/2026 09:15 UTC", messages: [
    { id: "h2a", from: "user", text: "Which placements end soon?" },
    { id: "h2b", from: "aila", text: "2 placements end within 60 days. Both companies have been reminded." },
  ] },
];

const TYPING_MS = 1300;
const uid = () => Math.random().toString(36).slice(2, 10);
const stamp = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} UTC`;
};

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [history, setHistory] = useState<Conversation[]>(SEED);
  const opener = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTyping = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setTyping(false);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // A new role starts a fresh conversation: one role never sees the other's messages or history.
  const { role } = useRole();
  const lastRole = useRef(role);
  useEffect(() => {
    if (lastRole.current === role) return;
    lastRole.current = role;
    stopTyping();
    setMessages([]);
    setHistory(SEED);
  }, [role]);

  const openPanel = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setOpen(false);
    const el = opener.current;
    // Return focus to whatever opened the panel once it has unmounted.
    setTimeout(() => el?.isConnected && el.focus(), 0);
  }, []);

  const send = useCallback((text: string, answer: () => Reply) => {
    const q = text.trim();
    if (!q || timer.current) return;
    setMessages((m) => [...m, { id: uid(), from: "user", text: q }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      const r = answer();
      setMessages((m) => [...m, { id: uid(), from: "aila", text: r.text, link: r.link, table: r.table }]);
      timer.current = null;
      setTyping(false);
    }, TYPING_MS);
  }, []);

  const archive = (msgs: Message[]) => {
    if (!msgs.length) return;
    setHistory((h) => [{ id: uid(), title: msgs[0].text, when: stamp(), messages: msgs }, ...h]);
  };

  const newConversation = () => {
    stopTyping();
    archive(messages);
    setMessages([]);
  };

  const deleteConversation = () => {
    stopTyping();
    setMessages([]);
  };

  const loadConversation = (id: string) => {
    const c = history.find((x) => x.id === id);
    if (!c) return;
    stopTyping();
    archive(messages);
    setHistory((h) => h.filter((x) => x.id !== id));
    setMessages(c.messages);
  };

  return (
    <AssistantCtx.Provider value={{ open, openPanel, closePanel, messages, typing, history, send, newConversation, deleteConversation, loadConversation }}>
      {children}
    </AssistantCtx.Provider>
  );
}

export function useAssistant() {
  const c = useContext(AssistantCtx);
  if (!c) throw new Error("useAssistant must be used inside AssistantProvider");
  return c;
}
