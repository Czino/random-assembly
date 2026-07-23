import { BookmarkIcon, CheckIcon } from "@/components/icons";

type ConnectionActionsProps = {
  connection: string | null;
  visible: boolean;
  onMakeNewConnection: () => void;
  onSaveConnection: () => void;
  saveDisabled: boolean;
  justSaved: boolean;
};

export function ConnectionActions({
  connection,
  visible,
  onMakeNewConnection,
  onSaveConnection,
  saveDisabled,
  justSaved,
}: ConnectionActionsProps) {
  return (
    <>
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
          onClick={onMakeNewConnection}
          className="rounded-full bg-accent px-8 py-4 font-sans text-xl font-semibold text-background transition-colors hover:bg-accent-hover cursor-pointer"
        >
          Make new connection
        </button>
        <button
          onClick={onSaveConnection}
          disabled={saveDisabled}
          aria-label="Save this connection"
          className="flex items-center gap-2 rounded-full border border-border px-6 py-4 font-sans text-xl text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {justSaved ? (
            <CheckIcon className="h-5 w-5" />
          ) : (
            <BookmarkIcon className="h-5 w-5" />
          )}
          {justSaved ? "Saved" : "Save"}
        </button>
      </div>
    </>
  );
}
