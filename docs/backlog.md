# Workshop backlog

Keep the Bible and handwriting at the centre. A pastor can open a passage and start writing without an account, a template or a tour. Research stays optional. Keep personal material on this device unless its owner explicitly chooses to share it.

Work in order within each section. IDs stay stable if priorities change. Verify each feature against the production build, then check the deployment separately. The size column is relative engineering effort and excludes acquiring content and permissions.

## Reading and research

| ID | State | Feature | Acceptance check | Size |
| --- | --- | --- | --- | --- |
| W01 | [PR #34](https://github.com/yhwyorg/workshop/pull/34) | Reliable offline reading and recovery | Disconnect, reopen a study, check ink and notes, follow a cross-reference, read an unopened book, edit and restore a backup. Detect and repair incomplete downloads. | M |
| W02 | Next | Passage and Scripture search | Enter a reference above the book list on a phone, or find an exact phrase across the World English Bible offline. Open a result and return without losing the search. | M |
| W03 | Queued | Verse explorer | Jump straight to languages, references or commentary. Keep Scripture and notes visible on wide screens and preserve the return path on phones. | M |
| W04 | Queued | Gathered research | Keep a passage, definition or permitted excerpt from W03 with its source. Reorder, reopen and export it with the study. | M |
| W05 | Queued | Greek and Hebrew word studies | From the original word, show occurrences by passage and book. Verify 10 uses of G3306 in John 15:1–11, 11 in the chapter and 40 in John in the current text. Keep numbering exceptions visible. | M |
| W06 | Queued | Trace through Scripture | Follow a sourced chain through John 15, Psalm 80 and Isaiah 5. Distinguish quotations, proposed allusions and thematic links. Save to W04. | L |
| W07 | Queued | Historical and literary context | Open a cited historical note, map or timeline for a passage. Show disagreements and missing coverage. Review source rights before publishing. | L |

## Personal library and preaching

| ID | State | Feature | Acceptance check | Size |
| --- | --- | --- | --- | --- |
| W08 | Queued | Private PDF and EPUB bookshelf | Import locally, find a reference through W02 and reopen a saved excerpt at its source page or location. | L |
| W09 | Queued | Personal sermon archive | With the owner's permission, index a sample archive by passage and date, surface past studies, and remove an item and its index. Keep unpublished material private. | L |
| W10 | Queued | Sermon organization and preaching | Arrange W04 discoveries and handwritten pages, check availability offline, then preach from a locked, readable view with an optional timer. Reuse W01. | M |
| W11 | Queued | Searchable handwriting | Preserve the original strokes, review and correct recognition, and jump from a W02 match to the right page. | L |
| W12 | Queued | Ask about selected sources | Choose sources, follow claims to exact passages or pages, and identify unsupported answers. Require consent before any private text leaves the device. | L |
| W13 | Queued | Optional private sync | Edit the same page offline on two devices, reconnect, and recover both versions. Keep local use and export available without signing in. | L |

## W01 release checks

- [x] Start with empty caches and check the status in Menu before disconnecting.
- [x] Reopen John 15 offline, preserve a mark, handwriting and typed edits, and open an unvisited book.
- [x] Follow an offline cross-reference. Clearly identify research that needs a connection.
- [x] Simulate missing cached data, retry while connected, and reopen without changing studies.
- [x] Export and restore a backup offline in a second prepared browser with no studies.

After each deployment, check the live site in a fresh browser. Record physical iPad checks separately from WebKit emulation.

Follow-up candidates include optional original-language downloads and an inventory of sources available for a particular sermon. The offline copy contains public reading material. A separate backup file protects the pastor's work.
