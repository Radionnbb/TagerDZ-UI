/**
 * OAuth Helper Utilities for Social Media Integration
 * Handles OAuth flows for Facebook, Instagram, TikTok, Telegram, and WhatsApp
 */

import { getDb } from './db';
import { socialMediaTokens } from '../drizzle/schema';

export interface OAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

export interface OAuthToken {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  scope?: string;
}

/**
 * Facebook OAuth Configuration
 */
export const facebookOAuthConfig: OAuthConfig = {
  clientId: process.env.FACEBOOK_APP_ID || '',
  clientSecret: process.env.FACEBOOK_APP_SECRET || '',
  redirectUri: `${process.env.APP_URL || 'http://localhost:3000'}/api/oauth/facebook/callback`,
};

/**
 * Instagram OAuth Configuration (uses Facebook)
 */
export const instagramOAuthConfig: OAuthConfig = {
  clientId: process.env.FACEBOOK_APP_ID || '',
  clientSecret: process.env.FACEBOOK_APP_SECRET || '',
  redirectUri: `${process.env.APP_URL || 'http://localhost:3000'}/api/oauth/instagram/callback`,
};

/**
 * TikTok OAuth Configuration
 */
export const tiktokOAuthConfig: OAuthConfig = {
  clientId: process.env.TIKTOK_CLIENT_ID || '',
  clientSecret: process.env.TIKTOK_CLIENT_SECRET || '',
  redirectUri: `${process.env.APP_URL || 'http://localhost:3000'}/api/oauth/tiktok/callback`,
};

/**
 * Telegram Bot Configuration
 */
export const telegramBotConfig = {
  token: process.env.TELEGRAM_BOT_TOKEN || '',
  webhookUrl: `${process.env.APP_URL || 'http://localhost:3000'}/api/webhook/telegram`,
};

/**
 * WhatsApp Business Configuration
 */
export const whatsappConfig = {
  businessAccountId: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID || '',
  accessToken: process.env.WHATSAPP_ACCESS_TOKEN || '',
  phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
};

/**
 * Generate Facebook OAuth Authorization URL
 */
export function generateFacebookAuthUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: facebookOAuthConfig.clientId,
    redirect_uri: facebookOAuthConfig.redirectUri,
    state,
    scope: 'pages_manage_metadata,pages_read_engagement,pages_read_user_content,pages_manage_posts',
    response_type: 'code',
  });

  return `https://www.facebook.com/v18.0/dialog/oauth?${params.toString()}`;
}

/**
 * Generate TikTok OAuth Authorization URL
 */
export function generateTikTokAuthUrl(state: string): string {
  const params = new URLSearchParams({
    client_key: tiktokOAuthConfig.clientId,
    redirect_uri: tiktokOAuthConfig.redirectUri,
    state,
    scope: 'user.info.basic,video.list,video.upload',
    response_type: 'code',
  });

  return `https://www.tiktok.com/v1/oauth/authorize?${params.toString()}`;
}

/**
 * Exchange Facebook authorization code for access token
 */
export async function exchangeFacebookCode(code: string): Promise<OAuthToken> {
  const params = new URLSearchParams({
    client_id: facebookOAuthConfig.clientId,
    client_secret: facebookOAuthConfig.clientSecret,
    redirect_uri: facebookOAuthConfig.redirectUri,
    code,
  });

  const response = await fetch('https://graph.facebook.com/v18.0/oauth/access_token', {
    method: 'POST',
    body: params,
  });

  if (!response.ok) {
    throw new Error(`Facebook OAuth error: ${response.statusText}`);
  }

  const data = await response.json() as any;
  return {
    accessToken: data.access_token,
    expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : undefined,
  };
}

/**
 * Exchange TikTok authorization code for access token
 */
export async function exchangeTikTokCode(code: string): Promise<OAuthToken> {
  const response = await fetch('https://open.tiktokapis.com/v1/oauth/token/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_key: tiktokOAuthConfig.clientId,
      client_secret: tiktokOAuthConfig.clientSecret,
      code,
      grant_type: 'authorization_code',
    }),
  });

  if (!response.ok) {
    throw new Error(`TikTok OAuth error: ${response.statusText}`);
  }

  const data = await response.json() as any;
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : undefined,
  };
}

/**
 * Refresh Facebook access token
 */
export async function refreshFacebookToken(accessToken: string): Promise<OAuthToken> {
  const params = new URLSearchParams({
    grant_type: 'fb_exchange_token',
    client_id: facebookOAuthConfig.clientId,
    client_secret: facebookOAuthConfig.clientSecret,
    fb_exchange_token: accessToken,
  });

  const response = await fetch('https://graph.facebook.com/v18.0/oauth/access_token', {
    method: 'POST',
    body: params,
  });

  if (!response.ok) {
    throw new Error(`Facebook token refresh error: ${response.statusText}`);
  }

  const data = await response.json() as any;
  return {
    accessToken: data.access_token,
    expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : undefined,
  };
}

/**
 * Refresh TikTok access token
 */
export async function refreshTikTokToken(refreshToken: string): Promise<OAuthToken> {
  const response = await fetch('https://open.tiktokapis.com/v1/oauth/token/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_key: tiktokOAuthConfig.clientId,
      client_secret: tiktokOAuthConfig.clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!response.ok) {
    throw new Error(`TikTok token refresh error: ${response.statusText}`);
  }

  const data = await response.json() as any;
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : undefined,
  };
}

/**
 * Get Facebook page info
 */
export async function getFacebookPageInfo(accessToken: string, pageId: string): Promise<any> {
  const response = await fetch(`https://graph.facebook.com/v18.0/${pageId}?fields=id,name,picture&access_token=${accessToken}`);

  if (!response.ok) {
    throw new Error(`Failed to get Facebook page info: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get TikTok user info
 */
export async function getTikTokUserInfo(accessToken: string): Promise<any> {
  const response = await fetch('https://open.tiktokapis.com/v1/user/info/', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get TikTok user info: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Check if token needs refresh
 */
export function isTokenExpired(expiresAt?: number): boolean {
  if (!expiresAt) return false;
  return Date.now() > expiresAt - 5 * 60 * 1000; // Refresh 5 minutes before expiry
}

/**
 * Store OAuth token in database
 */
export async function storeOAuthToken(
  userId: number,
  platform: 'facebook' | 'instagram' | 'tiktok' | 'telegram' | 'whatsapp',
  token: OAuthToken,
  pageId?: string,
  pageName?: string
): Promise<any> {
  const db = await getDb();
  if (!db) {
    throw new Error('Database not available');
  }
  return db.insert(socialMediaTokens).values({
    userId,
    platform,
    accessToken: token.accessToken,
    refreshToken: token.refreshToken || undefined,
    pageId: pageId || undefined,
    pageName: pageName || undefined,
    scope: token.scope,
    tokenExpiresAt: token.expiresAt ? new Date(token.expiresAt) : undefined,
  });
}

/**
 * Get stored OAuth token from database
 */
export async function getStoredOAuthToken(
  userId: number,
  platform: string
): Promise<any> {
  const db = await getDb();
  if (!db) {
    throw new Error('Database not available');
  }
  
  const { eq, and } = await import('drizzle-orm');
  const result = await db.select().from(socialMediaTokens)
    .where(
      and(
        eq(socialMediaTokens.userId, userId),
        eq(socialMediaTokens.platform, platform as any)
      )
    )
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Validate if token is expired
 */
export function validateTokenExpiry(token: any): boolean {
  if (!token.tokenExpiresAt) return true;
  return new Date(token.tokenExpiresAt) > new Date();
}
