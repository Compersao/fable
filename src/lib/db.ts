import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export type StarRecord = {
  id: number;
  email: string;
  city_name: string;
  city_uf: string;
  guide_interest: number;
  origin: string | null;
  created_at: string;
};

export type CityAggregate = {
  cityName: string;
  cityUf: string;
  count: number;
};

export type AddStarResult =
  | { ok: true; id: number; cityCount: number; nationalCount: number }
  | { ok: false; error: "duplicate_email" };

const SCHEMA = `
CREATE TABLE IF NOT EXISTS stars (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  city_name TEXT NOT NULL,
  city_uf TEXT NOT NULL,
  guide_interest INTEGER NOT NULL DEFAULT 0,
  origin TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_stars_city ON stars(city_name, city_uf);
CREATE INDEX IF NOT EXISTS idx_stars_created ON stars(created_at);
`;

export class StarStore {
  private db: Database.Database;

  constructor(dbPath: string) {
    if (dbPath !== ":memory:") {
      fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    }
    this.db = new Database(dbPath);
    this.db.pragma("journal_mode = WAL");
    this.db.exec(SCHEMA);
  }

  addStar(input: {
    email: string;
    cityName: string;
    cityUf: string;
    guideInterest: boolean;
    origin: string | null;
  }): AddStarResult {
    try {
      const stmt = this.db.prepare(
        `INSERT INTO stars (email, city_name, city_uf, guide_interest, origin)
         VALUES (@email, @cityName, @cityUf, @guideInterest, @origin)`
      );
      const info = stmt.run({
        email: input.email,
        cityName: input.cityName,
        cityUf: input.cityUf,
        guideInterest: input.guideInterest ? 1 : 0,
        origin: input.origin,
      });
      return {
        ok: true,
        id: Number(info.lastInsertRowid),
        cityCount: this.getCityCount(input.cityName, input.cityUf),
        nationalCount: this.getNationalCount(),
      };
    } catch (err: unknown) {
      if (
        err instanceof Error &&
        "code" in err &&
        (err as { code?: string }).code === "SQLITE_CONSTRAINT_UNIQUE"
      ) {
        return { ok: false, error: "duplicate_email" };
      }
      throw err;
    }
  }

  getCityCount(cityName: string, cityUf: string): number {
    const row = this.db
      .prepare(`SELECT COUNT(*) AS c FROM stars WHERE city_name = ? AND city_uf = ?`)
      .get(cityName, cityUf) as { c: number };
    return row.c;
  }

  getCityWeeklyCount(cityName: string, cityUf: string): number {
    const row = this.db
      .prepare(
        `SELECT COUNT(*) AS c FROM stars
         WHERE city_name = ? AND city_uf = ?
           AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-7 days')`
      )
      .get(cityName, cityUf) as { c: number };
    return row.c;
  }

  getNationalCount(): number {
    const row = this.db.prepare(`SELECT COUNT(*) AS c FROM stars`).get() as { c: number };
    return row.c;
  }

  getNationalWeeklyCount(): number {
    const row = this.db
      .prepare(
        `SELECT COUNT(*) AS c FROM stars
         WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-7 days')`
      )
      .get() as { c: number };
    return row.c;
  }

  getCityAggregates(): CityAggregate[] {
    const rows = this.db
      .prepare(
        `SELECT city_name, city_uf, COUNT(*) AS c
         FROM stars GROUP BY city_name, city_uf
         ORDER BY c DESC, city_name ASC`
      )
      .all() as { city_name: string; city_uf: string; c: number }[];
    return rows.map((r) => ({ cityName: r.city_name, cityUf: r.city_uf, count: r.c }));
  }

  getGuideCount(): number {
    const row = this.db
      .prepare(`SELECT COUNT(*) AS c FROM stars WHERE guide_interest = 1`)
      .get() as { c: number };
    return row.c;
  }

  close(): void {
    this.db.close();
  }
}

const DEFAULT_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "constelacao.db");

/** Singleton estável entre recargas do dev server. */
const globalStore = globalThis as unknown as { __starStore?: StarStore };

export function getStore(): StarStore {
  if (!globalStore.__starStore) {
    globalStore.__starStore = new StarStore(DEFAULT_PATH);
  }
  return globalStore.__starStore;
}
