// Data table. Cells are markdown-inline; Archivo type, hairline rules.
import { renderInline } from "../../lib/markdown.jsx";

export default function Table({ block }) {
  return (
    <figure className="block block-table breakout">
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {block.headers.map((h, i) => (
                <th key={i} scope="col">
                  {renderInline(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c}>{renderInline(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.caption && (
        <figcaption className="table-caption">{renderInline(block.caption)}</figcaption>
      )}
    </figure>
  );
}
