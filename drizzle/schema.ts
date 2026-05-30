import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, longtext } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Social Media Tokens table for storing OAuth tokens from various platforms
 * (Facebook, Instagram, TikTok, Telegram, WhatsApp)
 */
export const socialMediaTokens = mysqlTable("socialMediaTokens", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  platform: mysqlEnum("platform", ["facebook", "instagram", "tiktok", "telegram", "whatsapp"]).notNull(),
  pageId: varchar("pageId", { length: 255 }),
  pageName: varchar("pageName", { length: 255 }),
  accessToken: longtext("accessToken").notNull(),
  refreshToken: longtext("refreshToken"),
  tokenExpiresAt: timestamp("tokenExpiresAt"),
  scope: text("scope"),
  metadata: longtext("metadata"), // JSON string for additional data
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SocialMediaToken = typeof socialMediaTokens.$inferSelect;
export type InsertSocialMediaToken = typeof socialMediaTokens.$inferInsert;

/**
 * Merchant Settings table for storing delivery and payment configurations
 */
export const merchantSettings = mysqlTable("merchantSettings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  deliveryProvider: mysqlEnum("deliveryProvider", ["ecom_delivery", "dhd_ecotrack", "none"]).default("none"),
  deliveryApiKey: varchar("deliveryApiKey", { length: 255 }),
  deliveryApiToken: varchar("deliveryApiToken", { length: 255 }),
  bankAccountNumber: varchar("bankAccountNumber", { length: 255 }),
  bankRibNumber: varchar("bankRibNumber", { length: 255 }),
  whatsappNumber: varchar("whatsappNumber", { length: 20 }),
  satimMerchantId: varchar("satimMerchantId", { length: 255 }),
  satimApiKey: varchar("satimApiKey", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MerchantSetting = typeof merchantSettings.$inferSelect;
export type InsertMerchantSetting = typeof merchantSettings.$inferInsert;

/**
 * Relations
 */
export const usersRelations = relations(users, ({ many, one }) => ({
  socialMediaTokens: many(socialMediaTokens),
  merchantSettings: one(merchantSettings),
}));

export const socialMediaTokensRelations = relations(socialMediaTokens, ({ one }) => ({
  user: one(users, {
    fields: [socialMediaTokens.userId],
    references: [users.id],
  }),
}));

export const merchantSettingsRelations = relations(merchantSettings, ({ one }) => ({
  user: one(users, {
    fields: [merchantSettings.userId],
    references: [users.id],
  }),
}));