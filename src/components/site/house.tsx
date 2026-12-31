export const TREES = [
  [246, 366, 19],
  [392, 384, 15],
  [226, 508, 12],
  [418, 498, 13],
] as const;

/** The house, folded up from flat pieces with CSS 3D transforms. */
export function House() {
  return (
    <div className="lot-house">
      <span className="wall front"><b /><b /><b /></span>
      <span className="wall side" />
      <span className="wall west" />
      <span className="gable east" />
      <span className="gable west" />
      <span className="roof back" />
      <span className="roof fore" />
      <span className="wall garage"><b /></span>
      <span className="wall garage-side" />
      <span className="roof garage-roof" />
    </div>
  );
}
