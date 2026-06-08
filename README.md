# AI Design Tool

AI Design Tool is a component-based design template workbench built around Zero MCP / Relay component assets.

The MVP focuses on a controlled workflow:

```text
User requirement
  -> match complete page templates
  -> open a componentized draft canvas
  -> click a component
  -> inspect / search / recommend replacements
  -> replace with same-category components
  -> save draft state and operation logs
```

The current implementation imports real `mcp-组件-*` assets from the active Zero MCP / Relay file and caches them under `public/zero-components/`. Canvas thumbnails use self-contained normalized `.preview.svg` files sized to Relay bounds; raw MCP screenshots are kept separately as `.raw.png` files. Local mock templates remain only as fallback examples for the broader workflow.

## Tech Stack

- React
- TypeScript
- Vite
- Vitest
- CSS modules via plain CSS files

## Local Development

```bash
npm install
npm run dev
```

## Zero MCP Sync

Start from an open Relay / Zero file, keep the Zero MCP server available at `http://127.0.0.1:27618/mcp`, then run:

```bash
npm run sync:zero
```

By default the importer reads the first 4 `mcp-组件-*` nodes because screenshot export is slow. Increase the import count when needed:

```bash
ZERO_MCP_IMPORT_LIMIT=8 npm run sync:zero
```

## Verification

```bash
npm test
npm run build
```
