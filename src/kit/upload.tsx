import { useEffect, useId, useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { Button, Progress } from "./atoms.js";
import { IconButton } from "./collections.js";

export type UploadRequest = (
  file: File,
  context: { signal: AbortSignal; onProgress: (percent: number) => void },
) => Promise<void>;
// Use this adapter for multipart endpoints or provide a product-specific implementation.
export const multipartUpload =
  (endpoint: string, field = "file"): UploadRequest =>
  (file, { signal, onProgress }) =>
    new Promise((resolve, reject) => {
      if (signal.aborted) return reject(signal.reason);
      const form = new FormData();
      form.append(field, file);
      const request = new XMLHttpRequest();
      request.open("POST", endpoint);
      const abort = () => request.abort();
      request.upload.onprogress = (e) => {
        if (e.lengthComputable)
          onProgress(Math.round((e.loaded / e.total) * 100));
      };
      request.onload = () =>
        request.status >= 200 && request.status < 300
          ? resolve()
          : reject(new Error("HTTP " + request.status));
      request.onerror = () => reject(new Error("전송 실패"));
      request.onabort = () => reject(signal.reason);
      request.onloadend = () => signal.removeEventListener("abort", abort);
      signal.addEventListener("abort", abort, { once: true });
      request.send(form);
    });

type Task = {
  id: number;
  file: File;
  progress: number;
  state: "대기" | "전송 중" | "실패" | "취소됨" | "완료";
};
type Props = {
  label: string;
  upload: UploadRequest;
  multiple?: boolean;
  disabled?: boolean;
  accept?: string;
  onComplete?: (file: File) => void;
};
export function FileUpload({
  label,
  upload,
  multiple = true,
  disabled = false,
  accept,
  onComplete,
}: Props) {
  const [tasks, set] = useState<Task[]>([]),
    [over, drag] = useState(false);
  const input = useRef<HTMLInputElement>(null),
    serial = useRef(0),
    running = useRef(new Map<number, AbortController>()),
    id = useId();
  useEffect(() => {
    const map = running.current;
    return () => {
      for (const c of map.values()) c.abort();
      map.clear();
    };
  }, []);
  function patch(key: number, changes: Partial<Task>) {
    set((prev) =>
      prev.map((task) => (task.id === key ? { ...task, ...changes } : task)),
    );
  }
  function stop(key: number) {
    running.current.get(key)?.abort();
    running.current.delete(key);
    patch(key, { state: "취소됨", progress: 0 });
  }
  function add(files: File[]) {
    if (disabled || !files.length) return;
    const list = (multiple ? files : files.slice(0, 1)).map((file) => ({
      file,
      id: ++serial.current,
      progress: 0,
      state: "대기" as const,
    }));
    if (!multiple) for (const key of running.current.keys()) stop(key);
    set((prev) => (multiple ? [...prev, ...list] : list));
  }
  async function send(task: Task) {
    if (disabled || running.current.has(task.id)) return;
    const controller = new AbortController(),
      { signal } = controller;
    running.current.set(task.id, controller);
    patch(task.id, { state: "전송 중", progress: 0 });
    try {
      await upload(task.file, {
        signal,
        onProgress: (n) => {
          if (running.current.get(task.id) === controller && Number.isFinite(n))
            patch(task.id, {
              progress: Math.max(0, Math.min(99, Math.round(n))),
            });
        },
      });
    } catch {
      if (!signal.aborted) patch(task.id, { state: "실패" });
      return;
    } finally {
      if (running.current.get(task.id) === controller)
        running.current.delete(task.id);
    }
    if (!signal.aborted) {
      patch(task.id, { state: "완료", progress: 100 });
      onComplete?.(task.file);
    }
  }
  return (
    <div className="roots-upload" role="group" aria-label={label}>
      <label
        className="roots-drop"
        data-over={over}
        data-disabled={disabled}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) drag(true);
        }}
        onDragLeave={() => drag(false)}
        onDrop={(e) => {
          e.preventDefault();
          drag(false);
          add(Array.from(e.dataTransfer.files));
        }}
      >
        <Upload size={24} aria-hidden />
        <strong>{label}</strong>
        <small id={id}>파일을 선택하거나 끌어다 놓으세요.</small>
        <input
          ref={input}
          type="file"
          aria-label={label}
          aria-describedby={id}
          multiple={multiple}
          disabled={disabled}
          accept={accept}
          onChange={(e) => {
            add(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
      </label>
      {tasks.map((t) => (
        <div className="roots-transfer" key={t.id}>
          <div>
            <strong>{t.file.name}</strong>
            <IconButton
              label={t.file.name + " 목록에서 제거"}
              disabled={t.state === "전송 중" || disabled}
              onAction={() => {
                set((prev) => prev.filter((x) => x.id !== t.id));
                input.current?.focus();
              }}
            >
              <X size={16} aria-hidden />
            </IconButton>
          </div>
          <Progress label={t.file.name + " 진행률"} value={t.progress} />
          <div>
            <span role="status">
              {t.state} · {t.progress}%
            </span>
            {t.state !== "완료" && (
              <Button
                size="small"
                variant={t.state === "전송 중" ? "soft" : "fill"}
                disabled={disabled && t.state !== "전송 중"}
                onClick={() => (t.state === "전송 중" ? stop(t.id) : send(t))}
              >
                {t.state === "전송 중"
                  ? "취소"
                  : t.state === "대기"
                    ? "전송"
                    : "재시도"}
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
