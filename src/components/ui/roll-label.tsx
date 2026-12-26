/**
 * Button label that rolls on hover: the text slides up and a copy slides in
 * from below. The copy is hidden from screen readers. Styles: .roll-label in globals.css.
 */
export function RollLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="roll-label">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
