# Roots

Read public/llms.txt for the component index. Open public/components/<Name>.md for the example, composition, usage and accessibility guidance. Check actual types in src/kit or the installed package's lib/*.d.ts. The registry's props and controls describe the demo.

Respect the product's approved design, branding and platform. Reuse existing components and @roots/ui/style.css. Apply public/policy.json and public/tokens.json. Use Stack or approved spacing variables. Pair status with text and icons. Preserve focus, reduced motion and state through transitions. Only use the neutral Thumbnail fallback for missing media.

When changing Roots itself, edit scripts/tokens.mjs, scripts/catalog.mjs, scripts/additions.mjs, src/kit and src/docs as appropriate. npm run generate produces the catalog, snippets, token files and AI references. Do not edit generated output by hand. Run npm run verify and npm run smoke before release. Check the rendered documentation and the installed package separately. In a consuming project use its own build and tests plus npx --no-install roots-check on the affected UI paths.
