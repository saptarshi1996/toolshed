# Toolshed

A modern, browser-based toolbox for everyday data work with a clean interface. Every tool has its own URL, so you can bookmark it or share a link.

Everything runs in the browser. Nothing you paste is sent to a server.

## Tools

| Group | Tool | Path | Status |
| ----- | ---- | ---- | ------ |
| JSON  | Compare | `/compare` | Available |
| JSON  | Format | `/format` | Available |
| JSON  | Stringify | `/stringify` | Available |
| JSON  | Parse | `/parse` | Available |
| JSON  | To CSV | `/to-csv` | Available |
| JSON  | From CSV | `/from-csv` | Available |
| TEXT  | Base64 | `/base64` | Available |
| TEXT  | Decode Base64 | `/base64-decode` | Available |
| TEXT  | URL | `/url` | Available |
| AUTH  | JWT | `/jwt` | Available |
| TIME  | Timestamp | `/timestamp` | Available |
| GENERATE | UUID | `/uuid` | Available |
| GENERATE | Hash | `/hash` | Available |

More JSON tools (such as query) and other groups are planned.

### JSON Compare

Paste JSON on each side and see exactly what was added, removed, or changed.

- Both sides are editable and the comparison updates as you type.
- Differences are matched by path (`scripts.test`, `tags[2]`), so reordered keys and formatting are not changes.
- Changed lines are tinted in both editors, and every difference is listed below with its old and new value.
- Invalid JSON is reported with the line and message, instead of failing silently.
- Format and Clear buttons on each side, an option to ignore array order, and a filter for the list of differences.

### JSON Format

Validate JSON, then indent it or minify it.

- Indent with 2 spaces, 4 spaces or tabs, or minify to one line.
- It works on the text, so key order and number precision are untouched.
- Invalid JSON is reported with its line and message.

### JSON Stringify

Turn a JSON document into an escaped string, ready to paste into code or into another JSON value.

- The JSON is always minified first (whitespace outside strings is stripped, key order and number precision are untouched) and the result is wrapped in quotes, so there are no options to set.
- Invalid JSON is reported with its line, and the output stays empty until it is fixed.
- The output is read-only, wraps long lines, and has a Copy button.

### JSON Parse

The inverse of Stringify: turn an escaped JSON string back into the document it holds.

- The surrounding quotes are optional, and plain JSON that was never escaped is simply formatted.
- The result is always pretty printed with two-space indentation. It works on the text, so key order and number precision are untouched.
- If the string decodes but the text inside is not JSON, the decoded text is shown with the line and message of the problem.
- The output is read-only and has a Copy button.

### JSON to CSV

Paste JSON or upload a file, check the CSV, and download it.

- Only flat JSON is supported. Rows are the items of an array (or the one object, or the array inside `{ "data": [...] }`), and every value must be text, a number, a boolean or null. An object or array inside a row is rejected with the row and key, and an uploaded file like that is not loaded. Rows with different keys share the union of all columns.
- Pasted JSON is never changed: errors are reported with their line so you can fix them.
- Uploaded files (also by drag and drop) are cleaned first: byte-order mark, UTF-16, comments, trailing commas, and JSON Lines are handled, and a note says what was changed.
- Files over about 1 MB open as a read-only preview of their start instead of freezing the editor; the whole file is still converted. The CSV pane previews the first 200 rows, while Copy and Download include every row. Uploads are limited to 100 MB.
- Download writes UTF-8 with a byte-order mark so Excel reads it correctly, named after the uploaded file.

### CSV to JSON

Paste CSV with a header row and get an array of objects.

- Commas, semicolons and tabs are detected from the header. Quoted values may hold delimiters, quotes and line breaks.
- Numbers, booleans and `null` are typed only when nothing is lost, so `007`, `1.50` and very long IDs stay strings. This can be switched off.
- Short rows are filled with empty strings. Extra values, repeated column names and unclosed quotes are reported with their line.

### Base64

Encode text as Base64, or decode it back.

- Text is treated as UTF-8, so any character is safe.
- Decoding accepts standard and URL-safe Base64, with or without padding.

### URL

Percent-encode or decode text.

- **Component** is for a single value, such as a query parameter.
- **Full URL** keeps separators such as `/`, `?` and `&`.
- A `+` is left as it is when decoding, not turned into a space.

### JWT

Paste a token and read its header and payload.

- A leading `Bearer ` and stray line breaks are ignored.
- `iat`, `nbf` and `exp` are shown as local dates, with a badge saying whether the token has expired.
- The signature is **not** verified, and encrypted tokens (JWE) cannot be read.

### Timestamp

Convert between Unix timestamps and dates.

- Seconds, milliseconds, microseconds and nanoseconds are told apart by size.
- ISO 8601 dates are accepted. A date with no time is midnight UTC, and a time with no offset is local.
- Results show both Unix forms, ISO, UTC, local time and how long ago it was, each with a Copy button.

### UUID

Generate up to 1000 UUIDs at once.

- Version 4 is random. Version 7 starts with the time, so a batch sorts in the order it was made.

### Hash

See the SHA-1, SHA-256, SHA-384 and SHA-512 digests of some text.

- Text is hashed as UTF-8 with the browser's Web Crypto, which needs HTTPS or localhost.
- The editor uses `\n` line breaks, so pasted Windows text can hash differently from the original file.

## Getting started

```sh
npm install
npm run dev
```

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the tests once |
| `npm run test:watch` | Run the tests in watch mode |

## Tech

React 19, TypeScript, Vite, React Router, and CodeMirror 6 for the editors. Styling is plain CSS with design tokens in `src/index.css` and is dark only. Tests use Vitest and Testing Library.

## Project structure

```
src/
  components/   Sidebar, TopBar, Editor (CodeMirror wrapper), Icon
  lib/          Pure logic, such as the JSON parser and diff
  test/         Shared test setup and helpers
  tools/        One folder per tool group, plus the tool registry
  App.tsx       Layout and routes
```

## Adding a tool

1. Create the page in `src/tools/<group>/`, exporting a component.
2. If it needs a new icon, add it to `src/components/Icon.tsx`.
3. Add an entry to `groups` in `src/tools/registry.tsx` with its `name`, `path`, `icon`, and a lazy-loaded `component`.

The sidebar, routes, and page title all read from that registry, so nothing else needs wiring. Keep paths unique across groups.

## Testing and checks

- Unit tests cover the JSON parsing and diffing logic in `src/lib/`.
- Integration tests render the app and the Compare page and drive them like a user: routing, the sidebar, editing, and the differences list.
- Git hooks (Husky) run lint and a build before each commit, and the tests before each push. They are installed automatically by `npm install`.

## Deployment

Pushes to `main` deploy to GitHub Pages through `.github/workflows/deploy.yml`. The workflow lints, tests, and builds first, and only publishes if all three pass.

Because Pages serves the site under `/toolshed/` and has no server-side routing:

- The deploy sets `BASE_PATH=/toolshed/`, which Vite and the router both use.
- The build copies `index.html` to `404.html`, so opening a direct link such as `/toolshed/compare` still loads the app.
