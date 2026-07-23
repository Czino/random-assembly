"use client";

import { useEffect, useRef, useState } from "react";
import { ConnectionActions } from "@/components/ConnectionActions";
import { ConnectionHeader } from "@/components/ConnectionHeader";
import { EditableList } from "@/components/EditableList";
import { SavedConnectionsSidebar } from "@/components/SavedConnectionsSidebar";
import { ListIcon } from "@/components/icons";
import { useLocalList } from "@/hooks/useLocalList";

const DEFAULT_ELEMENTS = [
  "Glass house",
  "Chicken",
  "Pond",
  "Raft",
  "House",
  "Grapevine",
];
const DEFAULT_CONNECTION_TYPES = [
  "attached to",
  "beside",
  "on",
  "under",
  "over",
  "opposed to",
  "around",
  "inside",
  "through",
];

function pickRandom(list: string[]) {
  return list[Math.floor(Math.random() * list.length)];
}

function buildConnection(elements: string[], connectionTypes: string[]) {
  if (elements.length < 2 || connectionTypes.length === 0) return null;
  const first = pickRandom(elements);
  const second = pickRandom(elements);
  const type = pickRandom(connectionTypes);
  return `${first} ${type} ${second}`;
}

export default function Home() {
  const [elements, setElements] = useLocalList(
    "random-assembly:elements",
    DEFAULT_ELEMENTS,
  );
  const [connectionTypes, setConnectionTypes] = useLocalList(
    "random-assembly:connection-types",
    DEFAULT_CONNECTION_TYPES,
  );
  const [savedConnections, setSavedConnections] = useLocalList(
    "random-assembly:saved-connections",
    [] as string[],
  );
  const [connection, setConnection] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const sidebarTriggerRef = useRef<HTMLButtonElement>(null);

  function closeSidebar() {
    setSidebarOpen(false);
    sidebarTriggerRef.current?.focus();
  }

  useEffect(() => {
    // Randomized only after mount to avoid a server/client hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConnection(buildConnection(elements, connectionTypes));
    setVisible(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function makeNewConnection() {
    setVisible(false);
    window.setTimeout(() => {
      setConnection(buildConnection(elements, connectionTypes));
      setVisible(true);
    }, 200);
  }

  function resetAll() {
    setElements(DEFAULT_ELEMENTS);
    setConnectionTypes(DEFAULT_CONNECTION_TYPES);
    setVisible(false);
    window.setTimeout(() => {
      setConnection(
        buildConnection(DEFAULT_ELEMENTS, DEFAULT_CONNECTION_TYPES),
      );
      setVisible(true);
    }, 200);
  }

  function saveConnection() {
    if (!connection) return;
    setSavedConnections((prev) => [connection, ...prev]);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1500);
  }

  function addSavedConnection(value: string) {
    setSavedConnections((prev) => [value, ...prev]);
  }

  function removeSavedConnection(index: number) {
    setSavedConnections((prev) => prev.filter((_, i) => i !== index));
  }

  function editSavedConnection(index: number, value: string) {
    setSavedConnections((prev) =>
      prev.map((item, i) => (i === index ? value : item)),
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-6 py-16">
      <button
        ref={sidebarTriggerRef}
        onClick={() => setSidebarOpen(true)}
        aria-label="View saved connections"
        className="fixed right-4 top-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted shadow-md transition-colors hover:border-accent hover:text-accent cursor-pointer"
      >
        <ListIcon className="h-5 w-5" />
        {savedConnections.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent font-sans text-xs font-semibold text-background">
            {savedConnections.length}
          </span>
        )}
      </button>
      <main className="flex w-full max-w-2xl flex-col items-center gap-10">
        <ConnectionHeader />
        <ConnectionActions
          connection={connection}
          visible={visible}
          onMakeNewConnection={makeNewConnection}
          onSaveConnection={saveConnection}
          saveDisabled={!connection}
          justSaved={justSaved}
        />
        <div className="flex w-full flex-col gap-10 sm:flex-row">
          <EditableList
            title="Elements"
            tooltip="These are the building blocks that get randomly paired together above."
            items={elements}
            onAdd={(value) => setElements((prev) => [...prev, value])}
            onRemove={(index) =>
              setElements((prev) => prev.filter((_, i) => i !== index))
            }
            onEdit={(index, value) =>
              setElements((prev) =>
                prev.map((item, i) => (i === index ? value : item)),
              )
            }
          />
          <EditableList
            title="Connections"
            tooltip="These are the relationship words used to link two random elements, like “beside” or “under.” They're combined at random above — you can't create a specific pairing manually here."
            items={connectionTypes}
            onAdd={(value) => setConnectionTypes((prev) => [...prev, value])}
            onRemove={(index) =>
              setConnectionTypes((prev) => prev.filter((_, i) => i !== index))
            }
            onEdit={(index, value) =>
              setConnectionTypes((prev) =>
                prev.map((item, i) => (i === index ? value : item)),
              )
            }
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={resetAll}
            className="rounded-full border border-border px-6 py-4 font-sans text-xl text-muted transition-colors hover:border-danger hover:text-danger cursor-pointer"
          >
            Reset
          </button>
        </div>
      </main>
      <SavedConnectionsSidebar
        open={sidebarOpen}
        onClose={closeSidebar}
        connections={savedConnections}
        onAdd={addSavedConnection}
        onRemove={removeSavedConnection}
        onEdit={editSavedConnection}
      />
    </div>
  );
}
