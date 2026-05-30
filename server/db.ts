import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, socialMediaTokens, InsertSocialMediaToken, SocialMediaToken, merchantSettings, InsertMerchantSetting, MerchantSetting } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Social Media Tokens queries
 */
export async function saveSocialMediaToken(data: InsertSocialMediaToken): Promise<SocialMediaToken> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(socialMediaTokens).values(data);
  const insertedId = result[0].insertId;
  
  const tokens = await db.select().from(socialMediaTokens).where(eq(socialMediaTokens.id, insertedId as any));
  return tokens[0];
}

export async function getSocialMediaTokens(userId: number): Promise<SocialMediaToken[]> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  return await db.select().from(socialMediaTokens).where(eq(socialMediaTokens.userId, userId));
}

export async function getSocialMediaToken(userId: number, platform: string): Promise<SocialMediaToken | undefined> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.select().from(socialMediaTokens)
    .where(
      eq(socialMediaTokens.userId, userId) as any
    )
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function updateSocialMediaToken(id: number, data: Partial<InsertSocialMediaToken>): Promise<SocialMediaToken> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.update(socialMediaTokens).set(data).where(eq(socialMediaTokens.id, id));
  
  const result = await db.select().from(socialMediaTokens).where(eq(socialMediaTokens.id, id));
  return result[0];
}

export async function deleteSocialMediaToken(id: number): Promise<void> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.delete(socialMediaTokens).where(eq(socialMediaTokens.id, id));
}

/**
 * Merchant Settings queries
 */
export async function saveMerchantSettings(data: InsertMerchantSetting): Promise<MerchantSetting> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const existing = await db.select().from(merchantSettings).where(eq(merchantSettings.userId, data.userId!));
  
  if (existing.length > 0) {
    await db.update(merchantSettings).set(data).where(eq(merchantSettings.userId, data.userId!));
    const result = await db.select().from(merchantSettings).where(eq(merchantSettings.userId, data.userId!));
    return result[0];
  } else {
    const result = await db.insert(merchantSettings).values(data);
    const insertedId = result[0].insertId;
    const settings = await db.select().from(merchantSettings).where(eq(merchantSettings.id, insertedId as any));
    return settings[0];
  }
}

export async function getMerchantSettings(userId: number): Promise<MerchantSetting | undefined> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.select().from(merchantSettings).where(eq(merchantSettings.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateMerchantSettings(userId: number, data: Partial<InsertMerchantSetting>): Promise<MerchantSetting> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db.update(merchantSettings).set(data).where(eq(merchantSettings.userId, userId));
  
  const result = await db.select().from(merchantSettings).where(eq(merchantSettings.userId, userId));
  return result[0];
}
