/** Labelled image placeholder inside immersive modules: what the shot is + size. */
export function ImPh({ label, note }: { label: string; note?: string }) {
  return (
    <div className="im-ph">
      <span className="mono">{label}</span>
      {note !== undefined && <small>{note}</small>}
    </div>
  );
}
