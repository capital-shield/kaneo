# Fork-only migrations

Schema changes that exist in this fork but not in `usekaneo/kaneo` live here, in
their own chain with its own bookkeeping table
(`drizzle.__drizzle_migrations_fork`). `../drizzle/` is upstream's chain: never
add to it or edit it, so upstream merges never conflict there.

Drizzle applies a migration only when its journal `when` is newer than the
newest one recorded. A fork migration inside upstream's chain would therefore
make upstream migrations generated earlier than it be skipped silently.

Both chains run at startup (`src/index.ts`, upstream's first) and in the
integration tests (`tests/api-integration/helpers/database.ts`).

To change the fork's schema, edit `src/database/schema.ts`, then either edit
`0000_fork_schema.sql` and raise its `when`, or add a numbered file with a later
`when`. Write every statement so it can be replayed. `db:generate` always
reports the fork's columns as pending; do not commit what it writes.

Fork releases up to v2.31.0 also added `task.completed_at`,
`project.auto_archive_done_after_days` and `task_completedAt_idx` for the removed
auto-archive feature. They are unused and left in place so those releases can
still be rolled back to. If upstream ever adds a column with one of these names,
drop ours first or its migration will fail.
