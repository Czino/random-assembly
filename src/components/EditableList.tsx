"use client";

import { useState } from "react";
import { ChevronIcon, PencilIcon, PlusIcon, XIcon } from "./icons";
import { InfoTooltip } from "./InfoTooltip";

type EditableListProps = {
  title?: string;
  tooltip?: string;
  items: string[];
  addPlaceholder?: string;
  emptyMessage?: string;
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  onEdit: (index: number, value: string) => void;
};

export function EditableList({
  title,
  tooltip,
  items,
  addPlaceholder = "Add new item…",
  emptyMessage,
  onAdd,
  onRemove,
  onEdit,
}: EditableListProps) {
  const [draft, setDraft] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const [expanded, setExpanded] = useState(true);
  const collapsible = Boolean(title);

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
    <div className="flex min-h-0 w-full flex-1 flex-col gap-4">
      {title && (
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
            {title}{" "}
            <span className="text-lg font-normal text-muted">
              ({items.length})
            </span>
            {tooltip && (
              <InfoTooltip label={`About ${title}`} text={tooltip} />
            )}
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
      )}
      {(!collapsible || expanded) && (
        <div className="flex min-h-0 flex-1 flex-col gap-4">
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder={addPlaceholder}
              className="flex-1 rounded-full border border-border bg-card px-5 py-3 text-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              onClick={handleAdd}
              aria-label={title ? `Add to ${title}` : "Add item"}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-background transition-colors hover:bg-accent-hover cursor-pointer"
            >
              <PlusIcon className="h-5 w-5" />
            </button>
          </div>
          <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
            {items.length === 0 && emptyMessage && (
              <li className="text-muted">{emptyMessage}</li>
            )}
            {items.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card pl-4 pr-1 py-1"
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
                  <span
                    onClick={() => startEdit(index, item)}
                    className="flex-1 cursor-text text-lg text-foreground"
                  >
                    {item}
                  </span>
                )}
                <div className="flex items-center">
                  <button
                    onClick={() => startEdit(index, item)}
                    aria-label={`Edit ${item}`}
                    className="flex size-12 items-center justify-center rounded-full text-muted transition-colors hover:bg-background hover:text-accent cursor-pointer"
                  >
                    <PencilIcon className="size-6" />
                  </button>
                  <button
                    onClick={() => onRemove(index)}
                    aria-label={`Remove ${item}`}
                    className="flex size-12 items-center justify-center rounded-full text-muted transition-colors hover:bg-background hover:text-danger cursor-pointer"
                  >
                    <XIcon className="size-6" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
