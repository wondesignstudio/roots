import { useState, useRef } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Pencil } from "lucide-react";
import { Button, Checkbox, TextField } from "./atoms.js";
import { Pagination } from "./navigation.js";
import { IconButton } from "./collections.js";
type Props = {
  caption: string;
  headers: string[];
  rows: string[][];
  selectable?: boolean;
  editable?: boolean;
  pageSize?: number;
  onRowsChange?: (rows: string[][]) => void;
  onSelectionChange?: (indices: number[]) => void;
};
export function DataGrid({
  caption,
  headers,
  rows,
  selectable = true,
  editable = true,
  pageSize = 10,
  onRowsChange,
  onSelectionChange,
}: Props) {
  const [sort, order] = useState({ column: -1, reverse: false }),
    [selected, select] = useState<number[]>([]),
    [page, go] = useState(1);
  const [edit, start] = useState<number | null>(null),
    [draft, change] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const size = Math.max(1, Math.floor(pageSize) || 1),
    pages = Math.max(1, Math.ceil(rows.length / size)),
    current = Math.min(page, pages);
  const all = rows.map((r, i) => ({ r, i }));
  if (sort.column >= 0)
    all.sort(
      (a, b) =>
        (a.r[sort.column] || "").localeCompare(b.r[sort.column] || "", "ko", {
          numeric: true,
        }) * (sort.reverse ? -1 : 1),
    );
  const visible = all.slice((current - 1) * size, current * size),
    ids = visible.map((v) => v.i);
  const chosen = selected.filter((i) => i < rows.length),
    canEdit = editable && !!onRowsChange;
  function toggle(keys: number[], checked: boolean) {
    const next = checked
      ? [...new Set([...chosen, ...keys])]
      : chosen.filter((k) => !keys.includes(k));
    select(next);
    onSelectionChange?.(next);
  }
  function close() {
    start(null);
    requestAnimationFrame(() => {
      const el = root.current;
      if (el)
        (
          el.querySelector<HTMLButtonElement>(
            '[data-index="' + edit + '"] button',
          ) ?? el
        ).focus();
    });
  }
  return (
    <div
      className="roots-grid"
      ref={root}
      tabIndex={-1}
      role="group"
      aria-label={caption}
    >
      <div className="roots-grid-summary">
        <strong>{caption}</strong>
        <span role="status">
          {rows.length}건{selectable && " · " + chosen.length + "건 선택"}
        </span>
      </div>
      {edit !== null && canEdit && rows[edit] ? (
        <form
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              close();
            }
          }}
          onSubmit={(e) => {
            e.preventDefault();
            onRowsChange(rows.map((r, i) => (i === edit ? draft : r)));
            close();
          }}
        >
          {headers.map((h, j) => (
            <label key={j}>
              {h}
              <TextField
                autoFocus={j === 0}
                label={h}
                value={draft[j] ?? ""}
                onChange={(e) => {
                  const next = [...draft];
                  next[j] = e.target.value;
                  change(next);
                }}
              />
            </label>
          ))}
          <div>
            <Button variant="soft" size="medium" onClick={close}>
              취소
            </Button>
            <Button size="medium" type="submit">
              저장
            </Button>
          </div>
        </form>
      ) : (
        <>
          <table aria-label={caption}>
            <thead>
              <tr>
                {selectable && (
                  <th className="pick" scope="col">
                    <Checkbox
                      label=""
                      aria-label="현재 페이지 전체 선택"
                      disabled={!ids.length}
                      checked={
                        !!ids.length && ids.every((i) => chosen.includes(i))
                      }
                      onChange={(e) => toggle(ids, e.target.checked)}
                    />
                  </th>
                )}
                {headers.map((h, j) => {
                  const sorted = j === sort.column,
                    Icon = !sorted
                      ? ArrowUpDown
                      : sort.reverse
                        ? ArrowDown
                        : ArrowUp;
                  return (
                    <th
                      key={j}
                      scope="col"
                      aria-sort={
                        !sorted
                          ? undefined
                          : sort.reverse
                            ? "descending"
                            : "ascending"
                      }
                    >
                      <Button
                        size="small"
                        variant="ghost"
                        aria-label={h + " 정렬"}
                        onClick={() => {
                          go(1);
                          order({
                            column: j,
                            reverse: sorted && !sort.reverse,
                          });
                        }}
                      >
                        {h}
                        <Icon aria-hidden size={16} />
                      </Button>
                    </th>
                  );
                })}
                {canEdit && (
                  <th className="edit" scope="col">
                    편집
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {visible.map(({ r, i }) => (
                <tr key={i} data-checked={selectable && chosen.includes(i)}>
                  {selectable && (
                    <td className="pick">
                      <Checkbox
                        label=""
                        aria-label={(r[0] || i + 1) + " 선택"}
                        checked={chosen.includes(i)}
                        onChange={(e) => toggle([i], e.target.checked)}
                      />
                    </td>
                  )}
                  {headers.map((h, j) => (
                    <td key={j} data-label={h}>
                      {r[j]}
                    </td>
                  ))}
                  {canEdit && (
                    <td className="edit" data-index={i}>
                      <IconButton
                        label={(r[0] || i + 1) + " 수정"}
                        onAction={() => {
                          start(i);
                          change([...r]);
                        }}
                      >
                        <Pencil size={16} aria-hidden />
                      </IconButton>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <span>표시할 항목이 없습니다.</span>}
          {pages > 1 && (
            <Pagination page={current} total={pages} onPageChange={go} />
          )}
        </>
      )}
    </div>
  );
}
