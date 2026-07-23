"use client";

import { useEffect, useRef, useState } from "react";
import { EditableList } from "./EditableList";
import { CheckIcon, CopyIcon, XIcon } from "./icons";

type SavedConnectionsSidebarProps = {
  open: boolean;
  onClose: () => void;
  connections: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  onEdit: (index: number, value: string) => void;
};

export function SavedConnectionsSidebar({
  open,
  onClose,
  connections,
  onAdd,
  onRemove,
  onEdit,
}: SavedConnectionsSidebarProps) {
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  async function handleCopyAll() {
    if (connections.length === 0) return;
    const text = connections.join("\n");
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-foreground/20 backdrop-blur-[1px] transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col gap-4 border-l border-border bg-background px-6 py-8 shadow-xl transition-transform duration-200 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-foreground">
            Saved connections{" "}
            <span className="text-lg font-normal text-muted">
              ({connections.length})
            </span>
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close saved connections"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent cursor-pointer"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>
        <button
          onClick={handleCopyAll}
          disabled={connections.length === 0}
          className="flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 font-sans text-lg text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {copied ? (
            <CheckIcon className="h-4 w-4" />
          ) : (
            <CopyIcon className="h-4 w-4" />
          )}
          {copied ? "Copied!" : "Copy all"}
        </button>
        <EditableList
          items={connections}
          addPlaceholder="Add new connection…"
          emptyMessage="No saved connections yet."
          onAdd={onAdd}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      </aside>
    </>
  );
}
