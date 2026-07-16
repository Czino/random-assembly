"use client";

import { useState } from "react";
import { ChevronIcon, PencilIcon, PlusIcon, XIcon } from "./icons";

type EditableListProps = {
  title: string;
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  onEdit: (index: number, value: string) => void;
};

export function EditableList({
  title,
  items,
  onAdd,
  onRemove,
  onEdit,
}: EditableListProps) {
  const [draft, setDraft] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const [expanded, setExpanded] = useState(true);

  function handleAdd() {
    const value = draft.trim();
    if (!value) return;
    onAdd(value);
    setDraft("");
  }

  function startEdit(index: number, value: string) {
    setEditingIndex(index);
    setEditingValue(value);
  }

  function commitEdit() {
    if (editingIndex === null) return;
    const value = editingValue.trim();
    if (value) onEdit(editingIndex, value);
    setEditingIndex(null);
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-foreground">
          {title}{" "}
          <span className="text-lg font-normal text-muted">
            ({items.length})
          </span>
        </h2>
        <button
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-label={expanded ? `Collapse ${title}` : `Expand ${title}`}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent cursor-pointer"
        >
          <ChevronIcon
            className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      {expanded && (
        <>
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="Add new item…"
              className="flex-1 rounded-full border border-border bg-card px-5 py-3 text-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              onClick={handleAdd}
              aria-label={`Add to ${title}`}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-background transition-colors hover:bg-accent-hover cursor-pointer"
            >
              <PlusIcon className="h-5 w-5" />
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {items.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-3"
              >
                {editingIndex === index ? (
                  <input
                    autoFocus
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitEdit();
                      if (e.key === "Escape") setEditingIndex(null);
                    }}
                    onBlur={commitEdit}
                    className="flex-1 rounded-full border border-border bg-background px-3 py-1 text-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                ) : (
                  <span className="text-lg text-foreground">{item}</span>
                )}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEdit(index, item)}
                    aria-label={`Edit ${item}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-background hover:text-accent cursor-pointer"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onRemove(index)}
                    aria-label={`Remove ${item}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-background hover:text-danger cursor-pointer"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
