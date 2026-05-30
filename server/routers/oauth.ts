/**
 * OAuth tRPC Router
 * Handles OAuth flows for social media platforms
 */

import { router, protectedProcedure } from '../_core/trpc';
import { z } from 'zod';
import {
  generateFacebookAuthUrl,
  generateTikTokAuthUrl,
  exchangeFacebookCode,
  exchangeTikTokCode,
  getFacebookPageInfo,
  getTikTokUserInfo,
} from '../oauth-helpers';
import {
  handleFacebookCallback,
  handleInstagramCallback,
  handleTikTokCallback,
  refreshExpiredTokens,
} from '../oauth-callbacks';
import { saveSocialMediaToken, getSocialMediaTokens } from '../db';

export const oauthRouter = router({
  /**
   * Get Facebook OAuth authorization URL
   */
  getFacebookAuthUrl: protectedProcedure
    .input(
      z.object({
        pageId: z.string().optional(),
      })
    )
    .query(({ input }) => {
      const state = Buffer.from(
        JSON.stringify({
          userId: 'current', // Will be replaced with actual user ID
          platform: 'facebook',
          pageId: input.pageId,
          timestamp: Date.now(),
        })
      ).toString('base64');

      return {
        authUrl: generateFacebookAuthUrl(state),
        state,
      };
    }),

  /**
   * Get TikTok OAuth authorization URL
   */
  getTikTokAuthUrl: protectedProcedure.query(() => {
    const state = Buffer.from(
      JSON.stringify({
        userId: 'current',
        platform: 'tiktok',
        timestamp: Date.now(),
      })
    ).toString('base64');

    return {
      authUrl: generateTikTokAuthUrl(state),
      state,
    };
  }),

  /**
   * Handle Facebook OAuth callback
   */
  handleFacebookCallback: protectedProcedure
    .input(
      z.object({
        code: z.string(),
        state: z.string(),
        pageId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Verify state
        const decodedState = JSON.parse(
          Buffer.from(input.state, 'base64').toString()
        );

        if (decodedState.platform !== 'facebook') {
          throw new Error('Invalid state for Facebook callback');
        }

        // Handle callback
        const result = await handleFacebookCallback(
          input.code,
          ctx.user.id,
          input.pageId || decodedState.pageId
        );

        return {
          success: true,
          token: result,
        };
      } catch (error) {
        console.error('Facebook callback error:', error);
        throw error;
      }
    }),

  /**
   * Handle Instagram OAuth callback
   */
  handleInstagramCallback: protectedProcedure
    .input(
      z.object({
        code: z.string(),
        state: z.string(),
        pageId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Verify state
        const decodedState = JSON.parse(
          Buffer.from(input.state, 'base64').toString()
        );

        if (decodedState.platform !== 'instagram') {
          throw new Error('Invalid state for Instagram callback');
        }

        // Handle callback
        const result = await handleInstagramCallback(
          input.code,
          ctx.user.id,
          input.pageId || decodedState.pageId
        );

        return {
          success: true,
          token: result,
        };
      } catch (error) {
        console.error('Instagram callback error:', error);
        throw error;
      }
    }),

  /**
   * Handle TikTok OAuth callback
   */
  handleTikTokCallback: protectedProcedure
    .input(
      z.object({
        code: z.string(),
        state: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Verify state
        const decodedState = JSON.parse(
          Buffer.from(input.state, 'base64').toString()
        );

        if (decodedState.platform !== 'tiktok') {
          throw new Error('Invalid state for TikTok callback');
        }

        // Handle callback
        const result = await handleTikTokCallback(input.code, ctx.user.id);

        return {
          success: true,
          token: result,
        };
      } catch (error) {
        console.error('TikTok callback error:', error);
        throw error;
      }
    }),

  /**
   * Refresh expired tokens
   */
  refreshTokens: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      await refreshExpiredTokens(ctx.user.id);

      // Return updated tokens
      const tokens = await getSocialMediaTokens(ctx.user.id);

      return {
        success: true,
        tokens,
      };
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  }),

  /**
   * Get Facebook pages for a user
   */
  getFacebookPages: protectedProcedure
    .input(
      z.object({
        accessToken: z.string(),
      })
    )
    .query(async ({ input }) => {
      try {
        // Get user's pages from Facebook
        const response = await fetch(
          `https://graph.facebook.com/v18.0/me/accounts?access_token=${input.accessToken}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch Facebook pages');
        }

        const data = (await response.json()) as any;
        return data.data || [];
      } catch (error) {
        console.error('Failed to get Facebook pages:', error);
        throw error;
      }
    }),

  /**
   * Get TikTok user info
   */
  getTikTokUserInfo: protectedProcedure
    .input(
      z.object({
        accessToken: z.string(),
      })
    )
    .query(async ({ input }) => {
      try {
        return await getTikTokUserInfo(input.accessToken);
      } catch (error) {
        console.error('Failed to get TikTok user info:', error);
        throw error;
      }
    }),

  /**
   * Verify token validity
   */
  verifyToken: protectedProcedure
    .input(
      z.object({
        tokenId: z.number(),
      })
    )
    .query(async ({ ctx, input }) => {
      try {
        const { getSocialMediaToken } = await import('../db');
        const token = await getSocialMediaToken(ctx.user.id, '');

        if (!token) {
          return { valid: false, message: 'Token not found' };
        }

        // Check if token is expired
        if (token.tokenExpiresAt && new Date(token.tokenExpiresAt) <= new Date()) {
          return { valid: false, message: 'Token expired' };
        }

        return { valid: true, message: 'Token is valid' };
      } catch (error) {
        console.error('Token verification error:', error);
        throw error;
      }
    }),
});
