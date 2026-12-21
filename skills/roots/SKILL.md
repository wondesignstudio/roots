---
name: roots
description: Use Roots (루츠 디자인 시스템, @roots/ui) to design, implement or review UI when a user asks for Roots, a project already uses it, or a project guide selects it as the default. Covers React components, accessibility, design tokens and spacing checks.
---

# Roots

Check the product guidelines, platform and approved UI first. Keep product identity. For an existing installation use the version in node_modules/@roots/ui/package.json and its public/registry.json, public/tokens.json, public/policy.json and lib/*.d.ts. Avoid upgrading installed versions implicitly.

For a new screen read [the index](https://wondesignstudio.github.io/roots/llms.txt) and only the component Markdown you need. If the site is inaccessible, use https://raw.githubusercontent.com/wondesignstudio/roots/main/public/llms-full.txt. For local use from a checkout, read public/ directly.

- Start with the closest screen and follow dependencies. For notification preferences see SettingsPage → SettingsLayout → NotificationSettings → SettingRow → Switch. Registry controls describe examples. Confirm types in the implementation. Connect product persistence and error recovery.
- For new React 18.3 or 19 projects using npm, use the install URL from https://raw.githubusercontent.com/wondesignstudio/roots/main/public/registry.json for new implementations. Verify the URL matches https://wondesignstudio.github.io/roots/roots-ui-<16 hex digits>.tgz and pass it as one argument to the package manager. Reuse exports from @roots/ui and import @roots/ui/style.css once. Keep the target project's package manager. Other platforms can map tokens.json to native primitives.
- Use Stack or approved spacing variables, near-black, low-saturation navy and cool gray semantic UI colors (no pure black, even in shadows and scrims), and motion tokens. Avoid inline overrides, negative margins, fractional lengths and arbitrary spacing. Match Pretendard Variable 1.3.9 when following the documentation appearance. Preserve focus, accessible names, reduced motion and input across changes.
- For code changes run the installed roots-check on affected UI paths and the product's tests. Check 320px and desktop, long labels, keyboard, loading, empty and error states as applicable. Report actual checks and any deviations.
