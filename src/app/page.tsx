"use client";

import { useEffect, useState } from "react";
import { EditableList } from "@/components/EditableList";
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
  const [connection, setConnection] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-6 py-16">
      <main className="flex w-full max-w-2xl flex-col items-center gap-10">
        <header className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-4xl font-semibold text-foreground">
            Random Assembly
          </h1>
          <p className="max-w-xl text-lg text-muted">
            In permaculture design, random assembly is a brainstorming technique
            that pairs elements and relationships by chance to surface
            connections a linear mind might skip past. Forcing unlikely
            combinations — a chicken beside a pond, a raft attached to a
            grapevine — prompts you to ask why that link could work, and often
            uncovers genuinely useful placements and functions for a site.
          </p>
        </header>
        <div className="flex min-h-16 items-center justify-center text-center">
          <p
            className={`text-3xl font-medium text-foreground transition-opacity duration-200 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            {connection ?? "Add at least two elements and one connection type"}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={makeNewConnection}
            className="rounded-full bg-accent px-8 py-4 font-sans text-xl font-semibold text-background transition-colors hover:bg-accent-hover cursor-pointer"
          >
            Make new connection
          </button>
        </div>
        <div className="flex w-full flex-col gap-10 sm:flex-row">
          <EditableList
            title="Elements"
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
    </div>
  );
}
