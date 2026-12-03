# Campus Lost & Found

A campus recovery-board prototype for reporting lost or found property, finding possible matches by location, and tracking returns.

Serve this folder with `python -m http.server 8000`, then open http://localhost:8000. The board starts with three illustrative reports. Create a lost report at North Library, look for a possible match, and mark the report returned. Use the Resolved filter to reopen it.

Reports live in this browser's storage. A campus deployment needs a shared datastore, identity and moderation, and an ownership verification workflow.
