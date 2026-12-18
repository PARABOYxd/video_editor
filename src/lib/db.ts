import "server-only";
import { env } from "./env";
import { seedCategories, seedProfile, seedServices } from "./seed";
import { agencyV1Profile, agencyV1Services, legacyProfile, legacyServices, redesignCopy } from "./seed-legacy";
import type { Profile } from "./types";

/*
 * One tiny query interface over two drivers:
 *
 *  - Production (Vercel): postgres.js against DATABASE_URL (Neon, Supabase,
 *    any Postgres).
 *  - Local development without DATABASE_URL: PGlite, a WASM build of
 *    Postgres that runs in-process and stores data in .data/pglite. Same SQL,
 *    zero setup.
 *
 * During `next build` (parallel workers) and on Vercel without DATABASE_URL
 * there is no database: callers get `null` and serve the seed content
 * read-only.
 */

export type Row = Record<string, unknown>;
export type Db = { query<T extends Row = Row>(text: string, params?: unknown[]): Promise<T[]> };

const SCHEMA = `
create table if not exists settings (
  key text primary key,
  value jsonb not null
);
create table if not exists categories (
  id serial primary key,
  name text not null,
  slug text not null unique,
  sort int not null default 0
);
create table if not exists projects (
  id serial primary key,
  slug text not null unique,
  title text not null,
  category_id int references categories(id) on delete set null,
  client_type text not null default '',
  summary text not null default '',
  description text not null default '',
  duration text not null default '',
  video_url text not null default '',
  thumbnail_url text not null default '',
  year text not null default '',
  featured boolean not null default false,
  published boolean not null default true,
  is_sample boolean not null default false,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists services (
  id serial primary key,
  title text not null,
  description text not null default '',
  sort int not null default 0
);
create table if not exists testimonials (
  id serial primary key,
  name text not null,
  role text not null default '',
  quote text not null,
  photo_url text not null default '',
  published boolean not null default true,
  sort int not null default 0
);
-- Added in the editorial redesign. "add column if not exists" makes these
-- safe to run on databases created by the first version.
alter table projects add column if not exists client text not null default '';
alter table projects add column if not exists background text not null default '';
alter table projects add column if not exists objective text not null default '';
alter table projects add column if not exists approach text not null default '';
alter table projects add column if not exists role text not null default '';
alter table projects add column if not exists software jsonb not null default '[]'::jsonb;
alter table projects add column if not exists poster_url text not null default '';
alter table projects add column if not exists aspect_ratio text not null default '16:9';
alter table projects add column if not exists gallery jsonb not null default '[]'::jsonb;
alter table projects add column if not exists seo_title text not null default '';
alter table projects add column if not exists seo_description text not null default '';
alter table projects add column if not exists result text not null default '';
alter table projects add column if not exists captions_url text not null default '';
alter table projects add column if not exists project_type text;
alter table projects add column if not exists footage_source text not null default '';
alter table services add column if not exists deliverables text not null default '';
alter table services add column if not exists ideal_for text not null default '';
alter table services add column if not exists process text not null default '';
create table if not exists inquiries (
  id serial primary key,
  name text not null,
  email text not null,
  project_type text not null default '',
  budget text not null default '',
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table inquiries add column if not exists deadline text not null default '';
alter table inquiries add column if not exists reference_url text not null default '';
alter table inquiries add column if not exists phone text not null default '';
`;

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function migrateAndSeed(db: Db) {
  for (const stmt of SCHEMA.split(";").map((s) => s.trim()).filter(Boolean)) {
    await db.query(stmt);
  }

  await db.query("insert into settings (key, value) values ('profile', $1::jsonb) on conflict (key) do nothing", [
    JSON.stringify(seedProfile),
  ]);
  // Rebrand: rename only if the profile still has the old default name (admin edits stay).
  await db.query(
    `update settings set value = value || '{"brandName":"Rytora Studio","shortName":"Rytora Studio"}'::jsonb
     where key = 'profile' and value->>'brandName' = 'Rishab Jain & Kunal Gophane'`
  );
  for (const [i, name] of seedCategories.entries()) {
    await db.query("insert into categories (name, slug, sort) values ($1, $2, $3) on conflict (slug) do nothing", [
      name,
      slugify(name),
      i,
    ]);
  }
  // Earlier boots re-inserted the seed services on every start; drop those exact duplicates.
  await db.query(
    `delete from services s using services d
     where s.id > d.id and s.title = d.title and s.description = d.description`
  );
  // services has no unique column, so "on conflict" can't dedupe. Only seed into an empty table.
  const hasServices = await db.query("select 1 from services limit 1");
  if (!hasServices.length) {
    for (const [i, sv] of seedServices.entries()) {
      await db.query(
        "insert into services (title, description, deliverables, ideal_for, process, sort) values ($1, $2, $3, $4, $5, $6)",
        [sv.title, sv.description, sv.deliverables, sv.idealFor, sv.process, i]
      );
    }
  }
  await migrateToAgency(db);
  await migrateToAgencyV2(db);
  await migrateRedesignCopy(db);
  await migrateLaunchCopy(db);
}

/** Deep equality that ignores key order (jsonb reorders object keys). */
function same(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => same(v, b[i]));
  if (a && b && typeof a === "object" && typeof b === "object") {
    const ka = Object.keys(a).sort();
    const kb = Object.keys(b).sort();
    return same(ka, kb) && ka.every((k) => same((a as Row)[k], (b as Row)[k]));
  }
  return a === b;
}

// Profile copy that changed from "video editors" to "digital agency".
const AGENCY_COPY_KEYS = [
  "roleTitle", "heroLabel", "heroHeadline", "heroText", "footerBlurb", "intro",
  "philosophy", "approach", "experience", "difference", "software", "team",
] as const satisfies readonly (keyof Profile)[];
// Also rewritten in the redesign.
const AGENCY_V2_KEYS = [...AGENCY_COPY_KEYS, "location", "availability"] as const satisfies readonly (keyof Profile)[];

/**
 * Runs once per database (recorded in settings). Moves a database seeded by
 * the video-editing version to the agency catalogue without touching
 * anything edited in /admin:
 *  - profile fields still at their old starter value get the new copy;
 *  - old starter services, if unedited, are removed;
 *  - the new services are added, except titles that already exist.
 */
async function migrateToAgency(db: Db) {
  const KEY = "migration:agency-services";
  if ((await db.query("select 1 from settings where key = $1", [KEY])).length) return;

  const [row] = await db.query<{ value: Profile }>("select value from settings where key = 'profile'");
  if (row) {
    const patch: Partial<Profile> = {};
    for (const key of AGENCY_COPY_KEYS) {
      if (same(row.value[key], legacyProfile[key])) Object.assign(patch, { [key]: seedProfile[key] });
    }
    if (Object.keys(patch).length) {
      await db.query("update settings set value = value || $1::jsonb where key = 'profile'", [JSON.stringify(patch)]);
    }
  }

  for (const sv of legacyServices) {
    await db.query(
      "delete from services where title = $1 and description = $2 and deliverables = $3 and ideal_for = $4 and process = $5",
      [sv.title, sv.description, sv.deliverables, sv.idealFor, sv.process]
    );
  }

  const existing = new Set((await db.query<{ title: string }>("select title from services")).map((r) => slugify(r.title)));
  for (const [i, sv] of seedServices.entries()) {
    if (existing.has(slugify(sv.title))) continue;
    await db.query(
      "insert into services (title, description, deliverables, ideal_for, process, sort) values ($1, $2, $3, $4, $5, $6)",
      [sv.title, sv.description, sv.deliverables, sv.idealFor, sv.process, i]
    );
  }

  await db.query("insert into settings (key, value) values ($1, $2::jsonb) on conflict (key) do nothing", [
    KEY,
    JSON.stringify({ at: new Date().toISOString() }),
  ]);
}

async function connect(): Promise<Db | null> {
  if (process.env.NEXT_PHASE === "phase-production-build" && !env.databaseUrl) return null;

  if (env.databaseUrl) {
    const { default: postgres } = await import("postgres");
    const sql = postgres(env.databaseUrl, {
      max: 3,
      idle_timeout: 20,
      // Serverless poolers (Neon / Supabase pgbouncer) don't support prepared statements.
      prepare: false,
    });
    return {
      async query<T extends Row>(text: string, params: unknown[] = []) {
        return (await sql.unsafe(text, params as never[])) as unknown as T[];
      },
    };
  }

  if (env.isVercel) return null;

  // Local development: in-process Postgres.
  const { PGlite } = await import("@electric-sql/pglite");
  const { mkdir } = await import("node:fs/promises");
  const dir = `${process.cwd()}/.data/pglite`;
  await mkdir(dir, { recursive: true }); // PGlite won't create parent folders itself
  const pg = await PGlite.create(dir);
  return {
    async query<T extends Row>(text: string, params: unknown[] = []) {
      const res = await pg.query<T>(text, params);
      return res.rows;
    },
  };
}

// Bump the label when adding a migration, so a running dev server applies it on reload.
const VERSION = `${SCHEMA}\n-- migrations: agency, agency-v2, redesign-copy, launch-copy`;

const globalForDb = globalThis as unknown as { __veDb?: Promise<Db | null>; __veSchema?: string };

/** The database, migrated and seeded on first use; `null` when there is none. */
export function getDb(): Promise<Db | null> {
  // In dev the connection outlives a hot reload: apply new columns and migrations to it.
  if (globalForDb.__veDb && globalForDb.__veSchema !== VERSION) {
    globalForDb.__veSchema = VERSION;
    globalForDb.__veDb = globalForDb.__veDb.then(async (db) => {
      if (db) await migrateAndSeed(db);
      return db;
    });
  }
  if (!globalForDb.__veDb) {
    globalForDb.__veSchema = VERSION;
    globalForDb.__veDb = (async () => {
      const db = await connect();
      if (db) await migrateAndSeed(db);
      return db;
    })().catch((err) => {
      globalForDb.__veDb = undefined;
      globalForDb.__veSchema = undefined;
      throw err;
    });
  }
  return globalForDb.__veDb;
}

/** Like getDb, but throws a readable error when there is no database (for writes). */
export async function requireDb(): Promise<Db> {
  const db = await getDb();
  if (!db) {
    throw new Error("No database is configured. Set DATABASE_URL (see .env.example) to save changes.");
  }
  return db;
}

/**
 * The redesign (runs once, recorded in settings): plain-language profile and
 * service copy, consistent founder photos, and two more video services.
 * Again only values still exactly as the previous starter left them change.
 */
async function migrateToAgencyV2(db: Db) {
  const KEY = "migration:agency-v2";
  if ((await db.query("select 1 from settings where key = $1", [KEY])).length) return;

  const [row] = await db.query<{ value: Profile }>("select value from settings where key = 'profile'");
  if (row) {
    const patch: Partial<Profile> = {};
    for (const key of AGENCY_V2_KEYS) {
      if (same(row.value[key], agencyV1Profile[key])) Object.assign(patch, { [key]: seedProfile[key] });
    }
    if (Object.keys(patch).length) {
      await db.query("update settings set value = value || $1::jsonb where key = 'profile'", [JSON.stringify(patch)]);
    }
  }

  // Unedited services get the new copy.
  for (const old of agencyV1Services) {
    const next = seedServices.find((s) => s.title === old.title);
    if (!next || same(old, next)) continue;
    await db.query(
      `update services set description = $6, deliverables = $7, ideal_for = $8, process = $9
       where title = $1 and description = $2 and deliverables = $3 and ideal_for = $4 and process = $5`,
      [old.title, old.description, old.deliverables, old.idealFor, old.process, next.description, next.deliverables, next.idealFor, next.process]
    );
  }

  // New services, unless a service with that title already exists.
  const existing = new Set((await db.query<{ title: string }>("select title from services")).map((r) => slugify(r.title)));
  for (const [i, sv] of seedServices.entries()) {
    if (existing.has(slugify(sv.title))) continue;
    await db.query(
      "insert into services (title, description, deliverables, ideal_for, process, sort) values ($1, $2, $3, $4, $5, $6)",
      [sv.title, sv.description, sv.deliverables, sv.idealFor, sv.process, i]
    );
  }

  await db.query("insert into settings (key, value) values ($1, $2::jsonb) on conflict (key) do nothing", [
    KEY,
    JSON.stringify({ at: new Date().toISOString() }),
  ]);
}

// The copy the redesign brief asked to rewrite: the hero, the About story and
// the founders' roles. Set once even if it had been edited in /admin before
// (that older copy still described a video-editing duo); edit freely after.
const REDESIGN_KEYS = [
  "roleTitle", "heroLabel", "heroHeadline", "heroText", "footerBlurb", "intro",
  "philosophy", "approach", "experience", "difference", "location", "availability",
] as const satisfies readonly (keyof Profile)[];

async function migrateRedesignCopy(db: Db) {
  const KEY = "migration:redesign-copy";
  if ((await db.query("select 1 from settings where key = $1", [KEY])).length) return;

  const [row] = await db.query<{ value: Profile }>("select value from settings where key = 'profile'");
  if (row) {
    const patch: Partial<Profile> = Object.fromEntries(REDESIGN_KEYS.map((k) => [k, seedProfile[k]]));
    // Founders: new roles and bios; photos move to the matched pair unless a custom one was uploaded.
    const legacyPhotos = new Set([...legacyProfile.team, ...agencyV1Profile.team].map((m) => m.photoUrl));
    patch.team = (row.value.team ?? []).map((m) => {
      const fresh = seedProfile.team.find((t) => t.name === m.name);
      if (!fresh) return m;
      return { ...m, role: fresh.role, bio: fresh.bio, photoUrl: !m.photoUrl || legacyPhotos.has(m.photoUrl) ? fresh.photoUrl : m.photoUrl };
    });
    await db.query("update settings set value = value || $1::jsonb where key = 'profile'", [JSON.stringify(patch)]);
  }

  await db.query("insert into settings (key, value) values ($1, $2::jsonb) on conflict (key) do nothing", [
    KEY,
    JSON.stringify({ at: new Date().toISOString() }),
  ]);
}

/**
 * Launch copy (runs once): the hero and story no longer promise "one number
 * to call", and the tools list gains the web and analytics tools in use. Only values still exactly as the redesign left them change, so
 * anything edited in /admin/about is kept.
 */
const LAUNCH_TOOLS = ["Google Analytics", "Google Search Console", "Next.js", "React"];

async function migrateLaunchCopy(db: Db) {
  const KEY = "migration:launch-copy";
  if ((await db.query("select 1 from settings where key = $1", [KEY])).length) return;

  const [row] = await db.query<{ value: Profile }>("select value from settings where key = 'profile'");
  if (row) {
    const patch: Partial<Profile> = {};
    for (const k of Object.keys(redesignCopy) as (keyof typeof redesignCopy)[]) {
      if (row.value[k] === redesignCopy[k]) patch[k] = seedProfile[k];
    }
    // Tools for websites and tracking: added to the list, nothing removed.
    const software = row.value.software ?? [];
    const missing = LAUNCH_TOOLS.filter((t) => !software.includes(t));
    if (missing.length) patch.software = [...software, ...missing];
    if (Object.keys(patch).length) {
      await db.query("update settings set value = value || $1::jsonb where key = 'profile'", [JSON.stringify(patch)]);
    }
  }

  await db.query("insert into settings (key, value) values ($1, $2::jsonb) on conflict (key) do nothing", [
    KEY,
    JSON.stringify({ at: new Date().toISOString() }),
  ]);
}
