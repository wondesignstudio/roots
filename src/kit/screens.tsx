import { useState, type ReactNode } from "react";
import { Button, Stack } from "./atoms.js";
import { Notice, SettingRow } from "./molecules.js";
export type Preferences = { replies: boolean; news: boolean };
export function NotificationSettings({
  value,
  onChange,
  disabled = false,
}: {
  value: Preferences;
  onChange: (v: Preferences) => void;
  disabled?: boolean;
}) {
  return (
    <Stack direction="column" gap={12}>
      <SettingRow
        label="댓글 알림"
        description="내 글에 댓글이 달리면 알려드려요."
        disabled={disabled}
        checked={value.replies}
        onChange={(e) => onChange({ ...value, replies: e.target.checked })}
      />
      <SettingRow
        label="새 소식"
        description="새로운 기능과 업데이트를 받아요."
        disabled={disabled}
        checked={value.news}
        onChange={(e) => onChange({ ...value, news: e.target.checked })}
      />
    </Stack>
  );
}
export function SettingsLayout({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <section className="roots-stack roots-layout">
      <h2>{title}</h2>
      {children}
      <div>{actions}</div>
    </section>
  );
}
export function SettingsPage({
  initial = { replies: true, news: false },
  onSave,
}: {
  initial?: Preferences;
  onSave: (v: Preferences) => Promise<void>;
}) {
  const [value, set] = useState(initial),
    [state, status] = useState<"idle" | "pending" | "success" | "error">(
      "idle",
    );
  const pending = state === "pending";
  async function save() {
    if (pending) return;
    status("pending");
    try {
      await onSave(value);
      status("success");
    } catch {
      status("error");
    }
  }
  return (
    <SettingsLayout
      title="알림 설정"
      actions={
        <Button block loading={pending} onClick={save}>
          {pending
            ? "저장 중"
            : state === "error"
              ? "다시 저장하기"
              : "저장하기"}
        </Button>
      }
    >
      <NotificationSettings
        value={value}
        onChange={(v) => {
          set(v);
          status("idle");
        }}
        disabled={pending}
      />
      {state === "success" && (
        <Notice tone="success">알림 설정을 저장했어요.</Notice>
      )}
      {state === "error" && (
        <Notice tone="danger">저장하지 못했어요. 다시 시도해 주세요.</Notice>
      )}
    </SettingsLayout>
  );
}
