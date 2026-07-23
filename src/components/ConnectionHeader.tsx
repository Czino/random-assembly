import { InfoTooltip } from "@/components/InfoTooltip";

export function ConnectionHeader() {
  return (
    <>
      <header className="flex flex-col items-center gap-3 text-center">
        <h1 className="flex items-center gap-2 text-4xl font-semibold text-foreground">
          Random Assembly
          <InfoTooltip
            label="How this works"
            text="Connections are generated at random from the Elements and Connections lists below — press “Make new connection” to create one."
          />
        </h1>
        <p className="max-w-xl text-lg text-muted">
          In permaculture design, random assembly is a brainstorming technique
          that pairs elements and relationships by chance to surface connections
          a linear mind might skip past. Forcing unlikely combinations — a
          chicken beside a pond, a raft attached to a grapevine — prompts you to
          ask why that link could work, and often uncovers genuinely useful
          placements and functions for a site.
        </p>
      </header>
    </>
  );
}
