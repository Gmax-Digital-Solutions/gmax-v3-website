/** Rolling label: the text flips over on hover/focus (design .roll .ra/.rb). */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="ra">{children}</span>
      <span className="rb" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
