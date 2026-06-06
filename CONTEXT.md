# NamoLabs Domain Context

This glossary defines the ubiquitous language for the NamoLabs codebase. Use these terms exactly as defined in all code, documentation, and architecture discussions.

## Domain Dictionary

- **ContactMessage**: An enquiry submitted by a user through the platform (e.g., proposing a research collaboration). It has a defined lifecycle (unread, read, archived).
- **ApplicationPayload**: The raw data submitted by a user applying for a Role.
- **ValidatedResume**: A resume file that has been verified against business rules (e.g., size limits, correct MIME type).
- **Seam**: A structural boundary where an interface lives; a place where behavior can be altered or mocked without editing the caller in place.
- **Repository**: A module that abstracts data persistence and retrieval behind domain-specific interfaces, hiding infrastructure details (like Supabase).
- **Service Container**: A central registry that resolves and provides infrastructure dependencies (Adapters) to the UI.
