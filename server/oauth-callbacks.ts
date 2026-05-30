/**
 * OAuth Callback Handlers
 * Handles OAuth callbacks from various social media platforms
 */

import { TRPCError } from '@trpc/server';
import {
  exchangeFacebookCode,
  exchangeTikTokCode,
  refreshFacebookToken,
  refreshTikTokToken,
  storeOAuthToken,
  getFacebookPageInfo,
  getTikTokUserInfo,
} from './oauth-helpers';
import { saveSocialMediaToken } from './db';
import { InsertSocialMediaToken } from '../drizzle/schema';

/**
 * Handle Facebook OAuth callback
 */
export async function handleFacebookCallback(
  code: string,
  userId: number,
  pageId?: string
): Promise<any> {
  try {
    // Exchange code for access token
    const token = await exchangeFacebookCode(code);

    // Get page info if pageId is provided
    let pageName: string | undefined;
    if (pageId) {
      try {
        const pageInfo = await getFacebookPageInfo(token.accessToken, pageId);
        pageName = pageInfo.name;
      } catch (error) {
        console.warn('Failed to get Facebook page info:', error);
      }
    }

    // Store token in database
    const tokenData: InsertSocialMediaToken = {
      userId,
      platform: 'facebook',
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
      pageId: pageId || undefined,
      pageName: pageName,
      scope: 'pages_manage_metadata,pages_read_engagement,pages_read_user_content,pages_manage_posts',
      tokenExpiresAt: token.expiresAt ? new Date(token.expiresAt) : undefined,
      isActive: 1,
    };

    return await saveSocialMediaToken(tokenData);
  } catch (error) {
    console.error('Facebook OAuth callback error:', error);
    throw new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to process Facebook OAuth callback',
    });
  }
}

/**
 * Handle Instagram OAuth callback (uses Facebook)
 */
export async function handleInstagramCallback(
  code: string,
  userId: number,
  pageId?: string
): Promise<any> {
  try {
    // Exchange code for access token (same as Facebook)
    const token = await exchangeFacebookCode(code);

    // Get page info if pageId is provided
    let pageName: string | undefined;
    if (pageId) {
      try {
        const pageInfo = await getFacebookPageInfo(token.accessToken, pageId);
        pageName = pageInfo.name;
      } catch (error) {
        console.warn('Failed to get Instagram page info:', error);
      }
    }

    // Store token in database
    const tokenData: InsertSocialMediaToken = {
      userId,
      platform: 'instagram',
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
      pageId: pageId || undefined,
      pageName: pageName,
      scope: 'instagram_basic,instagram_graph_user_media',
      tokenExpiresAt: token.expiresAt ? new Date(token.expiresAt) : undefined,
      isActive: 1,
    };

    return await saveSocialMediaToken(tokenData);
  } catch (error) {
    console.error('Instagram OAuth callback error:', error);
    throw new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to process Instagram OAuth callback',
    });
  }
}

/**
 * Handle TikTok OAuth callback
 */
export async function handleTikTokCallback(
  code: string,
  userId: number
): Promise<any> {
  try {
    // Exchange code for access token
    const token = await exchangeTikTokCode(code);

    // Get user info
    let pageName: string | undefined;
    try {
      const userInfo = await getTikTokUserInfo(token.accessToken);
      pageName = userInfo.data?.user?.display_name;
    } catch (error) {
      console.warn('Failed to get TikTok user info:', error);
    }

    // Store token in database
    const tokenData: InsertSocialMediaToken = {
      userId,
      platform: 'tiktok',
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
      pageName: pageName,
      scope: 'user.info.basic,video.list,video.upload',
      tokenExpiresAt: token.expiresAt ? new Date(token.expiresAt) : undefined,
      isActive: 1,
    };

    return await saveSocialMediaToken(tokenData);
  } catch (error) {
    console.error('TikTok OAuth callback error:', error);
    throw new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to process TikTok OAuth callback',
    });
  }
}

/**
 * Handle Telegram webhook
 */
export async function handleTelegramWebhook(
  update: any,
  userId: number
): Promise<void> {
  try {
    // Process Telegram update
    // This is a simplified example - actual implementation depends on your use case
    console.log('Telegram webhook received:', update);

    // Store or update token as needed
    if (update.message?.from?.id) {
      const tokenData: InsertSocialMediaToken = {
        userId,
        platform: 'telegram',
        accessToken: update.message.from.id.toString(),
        pageId: update.message.from.id.toString(),
        pageName: update.message.from.first_name,
        isActive: 1,
      };

      await saveSocialMediaToken(tokenData);
    }
  } catch (error) {
    console.error('Telegram webhook error:', error);
  }
}

/**
 * Handle WhatsApp webhook
 */
export async function handleWhatsAppWebhook(
  update: any,
  userId: number
): Promise<void> {
  try {
    // Process WhatsApp update
    // This is a simplified example - actual implementation depends on your use case
    console.log('WhatsApp webhook received:', update);

    // Store or update token as needed
    if (update.contacts?.[0]?.wa_id) {
      const tokenData: InsertSocialMediaToken = {
        userId,
        platform: 'whatsapp',
        accessToken: update.contacts[0].wa_id,
        pageId: update.contacts[0].wa_id,
        pageName: update.contacts[0].profile?.name,
        isActive: 1,
      };

      await saveSocialMediaToken(tokenData);
    }
  } catch (error) {
    console.error('WhatsApp webhook error:', error);
  }
}

/**
 * Refresh all expired tokens for a user
 */
export async function refreshExpiredTokens(userId: number): Promise<void> {
  try {
    const { getSocialMediaTokens, updateSocialMediaToken } = await import('./db');
    const tokens = await getSocialMediaTokens(userId);

    for (const token of tokens) {
      if (!token.tokenExpiresAt || new Date(token.tokenExpiresAt) <= new Date()) {
        try {
          let newToken;

          if (token.platform === 'facebook' || token.platform === 'instagram') {
            newToken = await refreshFacebookToken(token.accessToken);
          } else if (token.platform === 'tiktok' && token.refreshToken) {
            newToken = await refreshTikTokToken(token.refreshToken);
          } else {
            continue; // Skip if no refresh method available
          }

          // Update token in database
          await updateSocialMediaToken(token.id, {
            accessToken: newToken.accessToken,
            refreshToken: newToken.refreshToken || token.refreshToken,
            tokenExpiresAt: newToken.expiresAt ? new Date(newToken.expiresAt) : undefined,
          });

          console.log(`Refreshed ${token.platform} token for user ${userId}`);
        } catch (error) {
          console.error(`Failed to refresh ${token.platform} token:`, error);
        }
      }
    }
  } catch (error) {
    console.error('Error refreshing expired tokens:', error);
  }
}
