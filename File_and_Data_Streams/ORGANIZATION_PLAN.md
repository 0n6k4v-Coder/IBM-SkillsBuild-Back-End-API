# Organization Plan — File and Data Streams

## Scope and constraints

- Scope is limited to `File_and_Data_Streams/`.
- The sibling `Back_End_APIs/` directory was not inspected, read, or used as a reference.
- This is a proposal only. Existing files remain in place; no source files have been moved, renamed, or deleted.
- The plan is derived from the current contents and relationships inside this module.

## Current inventory

| Current item | Observed role |
|---|---|
| `README.md` | Module overview, objectives, and lesson list |
| `Lessons/01_Event_Driven_Programming_in_Node_js.md` | Event-driven concepts and EventEmitter |
| `Lessons/02_File_Operations_Using_The_FS_Module_in_Node_js.md` | Large combined lesson covering FS, streams, HTTP/HTTPS, and activities |
| `Lessons/server.js` | Minimal HTTP server example |
| `Lessons/Additional Practice_Create an HTTP server in Node.js.pdf` | One-page additional-practice handout |
| `Lessons/image.png`, `image-1.png` … `image-5.png` | Readable/writable stream event illustrations referenced by the lesson |
| `Lessons/image-6.png` … `image-8.png` | HTTP server flow and request/response illustrations referenced by the lesson |

## Proposed destination structure

```text
File_and_Data_Streams/
├── README.md
├── ORGANIZATION_PLAN.md
├── lessons/
│   ├── 01-event-driven-programming.md
│   ├── 02-file-system-operations.md
│   ├── 03-nodejs-data-streams.md
│   └── 04-http-and-https-servers.md
├── examples/
│   ├── event-emitter/
│   │   └── country-events.js
│   ├── file-system/
│   │   └── file-operations.js
│   ├── streams/
│   │   ├── read-file-stream.js
│   │   └── write-file-stream.js
│   └── http-server/
│       ├── basic-server.js
│       ├── request-response.js
│       └── json-endpoint.js
├── assets/
│   ├── streams/
│   │   ├── readable-data-event.png
│   │   ├── readable-end-event.png
│   │   ├── readable-error-event.png
│   │   ├── writable-drain-event.png
│   │   ├── writable-finish-event.png
│   │   └── writable-error-event.png
│   └── http-server/
│       ├── server-lifecycle.png
│       ├── request-response.png
│       └── http-flow.png
└── exercises/
    └── http-server/
        ├── README.md
        └── reference/
            └── additional-http-server-practice.pdf
```

## Content boundaries

1. **Lesson 01 — Event-driven programming:** retain the sequential/event-driven comparison, EventEmitter fundamentals, custom events, and the country-data example.
2. **Lesson 02 — File-system operations:** extract FS module concepts, directory/file operations, sync vs async reads/writes, and the EventEmitter + FS integration example.
3. **Lesson 03 — Data streams:** extract stream fundamentals, file-vs-stream comparison, readable/writable streams, lifecycle events, and chunk-based examples.
4. **Lesson 04 — HTTP and HTTPS:** extract server lifecycle, HTTP/HTTPS concepts, request/response handling, JSON response example, and web-application activity.
5. **Exercises:** keep practice instructions and downloadable/reference material separate from the explanatory lesson text.

## Migration map

| Existing source | Proposed destination |
|---|---|
| `Lessons/01_Event_Driven_Programming_in_Node_js.md` | `lessons/01-event-driven-programming.md` |
| FS sections in `Lessons/02_...` (2.1, first 2.2, integration section) | `lessons/02-file-system-operations.md` |
| Stream section (2.3) in `Lessons/02_...` | `lessons/03-nodejs-data-streams.md` |
| HTTP/HTTPS section (2.4) in `Lessons/02_...` | `lessons/04-http-and-https-servers.md` |
| `Lessons/server.js` | `examples/http-server/basic-server.js` |
| Stream images `image.png`, `image-1.png` … `image-5.png` | `assets/streams/` with descriptive names |
| HTTP images `image-6.png` … `image-8.png` | `assets/http-server/` with descriptive names |
| Additional-practice PDF | `exercises/http-server/reference/` |

The existing combined lesson contains two sections numbered **2.2**. During the split, use stable lesson-local numbering (for example, 2.x for FS, 3.x for streams, and 4.x for HTTP) and update all internal links and image paths.

## Quality improvements to include during the split

- Give each lesson a consistent learning path: outcomes → concepts → worked example → explanation → practice → recap.
- Replace generic image references such as `image-3.png` with descriptive asset names and meaningful alt text.
- Extract runnable examples from prose into standalone JavaScript files; keep lesson snippets short and link to the complete example.
- Add a small `README.md` to each example group describing how to run it and what output/behavior to expect.
- Review technical accuracy while preserving the curriculum's learning goals. In particular, check the request URL/query parsing example: its route comparison currently compares the full URL to `/hello` before attempting to parse a query string, so a URL such as `/hello?name=John` will not enter that branch.
- Verify the one-page PDF's readability and whether it is text-based or image-based before deciding whether to retain it as-is or provide an accessible companion Markdown file.
- Keep generated test files and runtime output out of lesson and asset directories.

## Execution sequence

1. **Baseline and backup:** confirm version-control status for this module and preserve a recoverable copy before moving files.
2. **Create destination folders:** create the proposed `lessons/`, `examples/`, `assets/`, and `exercises/` structure.
3. **Split the combined lesson:** separate FS, streams, and HTTP/HTTPS content without silently dropping any sections, tables, code, or references.
4. **Extract examples:** move complete examples into focused JavaScript files and link them from the relevant lessons.
5. **Relocate and rename assets:** map every image reference before moving images; update Markdown paths and alt text in the same change.
6. **Rebuild module navigation:** update the root README with lesson order, prerequisites, example links, and exercise links.
7. **Validate:** check for broken local links, missing assets, duplicate headings/numbering, empty files, and syntax errors in JavaScript examples. Run examples only in isolated temporary locations where they cannot overwrite learning materials.
8. **Review and commit:** inspect the final diff and confirm that every original learning objective and resource is accounted for.

## Acceptance criteria

- All four lessons have clear, non-overlapping responsibilities.
- Every original image and the PDF is either mapped to a destination or explicitly documented as intentionally excluded.
- No Markdown link or image reference is broken.
- Runnable examples are separated from lesson prose and have run instructions.
- The duplicate section numbering is resolved.
- No source material is lost, and the final diff is reviewable.


## Migration record

- Executed the proposed organization within `File_and_Data_Streams` only.
- Preserved the original `Lessons/` contents under `source/original/` before restructuring.
- Split the combined lesson into file-system, streams, and HTTP/HTTPS lessons; retained Lesson 01.
- Copied visual aids into descriptive asset folders and copied the HTTP practice PDF into the exercise reference folder; original files remain preserved under `source/original/`.
- Added runnable examples and group READMEs.
- Corrected the duplicated FS subsection number and fixed query-string route matching in the standalone request/response example by parsing the URL before matching its pathname.
- No files outside this module were intentionally read or changed.
