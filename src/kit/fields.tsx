import { useEffect, useState, useRef, useId } from "react";
import { ChevronLeft, ChevronRight, X, Plus } from "lucide-react";
import { IconButton } from "./collections.js";
import { TextField } from "./atoms.js";

export function TagInput({
  label,
  tags,
  onTagsChange,
  disabled = false,
  placeholder = "태그 입력",
  limit = 10,
}: {
  label: string;
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  disabled?: boolean;
  placeholder?: string;
  limit?: number;
}) {
  const input = useRef<HTMLInputElement>(null),
    id = useId();
  const [text, set] = useState(""),
    [message, tell] = useState("");
  function add() {
    const next = text.trim().normalize("NFC");
    if (!next) return;
    if (tags.length >= limit)
      tell("최대 " + limit + "개까지 추가할 수 있습니다.");
    else if (tags.includes(next)) tell("이미 추가한 태그입니다.");
    else {
      onTagsChange([...tags, next]);
      set("");
      tell(next + " 추가됨");
    }
    input.current?.focus();
  }
  function remove(index: number) {
    onTagsChange(tags.filter((_, i) => i !== index));
    tell(tags[index] + " 삭제됨");
    input.current?.focus();
  }
  return (
    <div className="roots-tags">
      <label htmlFor={id}>{label}</label>
      <div className="roots-tag-box">
        {tags.map((tag, i) => (
          <span key={tag}>
            {tag}
            <IconButton
              label={tag + " 삭제"}
              disabled={disabled}
              onAction={() => remove(i)}
            >
              <X size={16} aria-hidden />
            </IconButton>
          </span>
        ))}
        <div>
          <TextField
            id={id}
            label={label}
            ref={input}
            disabled={disabled}
            placeholder={placeholder}
            value={text}
            aria-describedby={id + "-note"}
            onChange={(e) => {
              set(e.target.value);
              tell("");
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                add();
              }
              if (e.key === "Backspace" && !text && tags.length && !e.repeat) {
                e.preventDefault();
                remove(tags.length - 1);
              }
            }}
          />
          <IconButton
            label="태그 추가"
            disabled={disabled || !text.trim()}
            onAction={add}
            variant="soft"
          >
            <Plus size={20} aria-hidden />
          </IconButton>
        </div>
      </div>
      <small role="status" id={id + "-note"}>
        {message || "Enter 또는 쉼표로 추가하세요."} · {tags.length}/{limit}
      </small>
    </div>
  );
}

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
const keyOf = (d: Date) =>
  [
    String(d.getFullYear()).padStart(4, "0"),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
function monthShift(d: Date, n: number) {
  const y = d.getFullYear(),
    m = d.getMonth() + n;
  return new Date(y, m, Math.min(d.getDate(), new Date(y, m + 1, 0).getDate()));
}
type CalendarProps = {
  label: string;
  value?: string;
  onValueChange?: (day: string) => void;
  blocked?: string[];
  events?: string[];
  mondayFirst?: boolean;
  min?: string;
  max?: string;
};
export function Calendar({
  label,
  value,
  onValueChange,
  blocked = [],
  events = [],
  mondayFirst = false,
  min,
  max,
}: CalendarProps) {
  const [local, set] = useState("");
  const selected = value ?? local;
  const [cursor, move] = useState(() => {
    const date = new Date((selected || min || keyOf(new Date())) + "T12:00:00");
    return Number.isNaN(+date) ? new Date() : date;
  });
  useEffect(() => {
    if (!value) return;
    const target = new Date(value + "T12:00:00");
    if (!Number.isNaN(+target))
      move((prev) => (keyOf(prev) === value ? prev : target));
  }, [value]);
  const grid = useRef<HTMLDivElement>(null);
  const year = cursor.getFullYear(),
    month = cursor.getMonth();
  const first = mondayFirst ? 1 : 0;
  const offset = (new Date(year, month, 1).getDay() - first + 7) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const today = keyOf(new Date());
  function focusDate(next: Date) {
    move(next);
    requestAnimationFrame(() =>
      grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus(),
    );
  }
  return (
    <div className="roots-month" role="group" aria-label={label}>
      <div className="roots-month-head">
        <IconButton
          label="이전 달"
          onAction={() => move(monthShift(cursor, -1))}
        >
          <ChevronLeft size={20} aria-hidden />
        </IconButton>
        <strong aria-live="polite">
          {year}년 {month + 1}월
        </strong>
        <IconButton
          label="다음 달"
          onAction={() => move(monthShift(cursor, 1))}
        >
          <ChevronRight size={20} aria-hidden />
        </IconButton>
      </div>
      <div className="roots-days" ref={grid}>
        {weekdays.map((day, n) => (
          <span key={day} aria-hidden>
            {weekdays[(first + n) % 7]}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={i} aria-hidden />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const day = i + 1,
            d = new Date(year, month, day),
            key = keyOf(d),
            has = events.includes(key);
          const unavailable =
            blocked.includes(key) ||
            !!(min && key < min) ||
            !!(max && key > max);
          return (
            <button
              type="button"
              key={key}
              tabIndex={cursor.getDate() === day ? 0 : -1}
              aria-label={
                key +
                " " +
                weekdays[d.getDay()] +
                "요일" +
                (has ? " 일정 있음" : "") +
                (unavailable ? " 선택 불가" : "")
              }
              aria-disabled={unavailable}
              aria-current={today === key ? "date" : undefined}
              data-event={has}
              aria-pressed={selected === key}
              onClick={() => {
                if (!unavailable) {
                  move(d);
                  set(key);
                  onValueChange?.(key);
                }
              }}
              onKeyDown={(e) => {
                const delta = (
                  {
                    ArrowLeft: -1,
                    ArrowRight: 1,
                    ArrowUp: -7,
                    ArrowDown: 7,
                    Home: -((d.getDay() - first + 7) % 7),
                    End: 6 - ((d.getDay() - first + 7) % 7),
                  } as Record<string, number>
                )[e.key];
                if (delta !== undefined) {
                  e.preventDefault();
                  focusDate(new Date(year, month, day + delta));
                }
                if (e.key === "PageUp" || e.key === "PageDown") {
                  e.preventDefault();
                  focusDate(
                    monthShift(
                      d,
                      (e.key === "PageUp" ? -1 : 1) * (e.shiftKey ? 12 : 1),
                    ),
                  );
                }
              }}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="roots-month-note">
        <span role="status">{selected || "날짜 선택"}</span>
        {events.length > 0 && <span>• 일정</span>}
        {blocked.length > 0 && (
          <span>
            <s>선택 불가</s>
          </span>
        )}
      </div>
    </div>
  );
}
