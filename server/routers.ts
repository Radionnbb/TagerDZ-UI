import { getSessionCookieOptions } from "./_core/cookies";
import { COOKIE_NAME } from "../shared/const";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  saveSocialMediaToken,
  getSocialMediaTokens,
  getSocialMediaToken,
  updateSocialMediaToken,
  deleteSocialMediaToken,
  saveMerchantSettings,
  getMerchantSettings,
  updateMerchantSettings,
} from "./db";
import { oauthRouter } from "./routers/oauth";
import { paymentsRouter } from "./routers/payments";
import { deliveryRouter } from "./routers/delivery";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  socialMedia: router({
    saveToken: protectedProcedure
      .input(
        z.object({
          platform: z.enum(["facebook", "instagram", "tiktok", "telegram", "whatsapp"]),
          pageId: z.string().optional(),
          pageName: z.string().optional(),
          accessToken: z.string(),
          refreshToken: z.string().optional(),
          tokenExpiresAt: z.date().optional(),
          scope: z.string().optional(),
          metadata: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await saveSocialMediaToken({
          userId: ctx.user.id,
          ...input,
        });
      }),

    getTokens: protectedProcedure.query(async ({ ctx }) => {
      return await getSocialMediaTokens(ctx.user.id);
    }),

    getToken: protectedProcedure
      .input(z.object({ platform: z.string() }))
      .query(async ({ ctx, input }) => {
        return await getSocialMediaToken(ctx.user.id, input.platform);
      }),

    updateToken: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          platform: z.enum(["facebook", "instagram", "tiktok", "telegram", "whatsapp"]).optional(),
          pageId: z.string().optional(),
          pageName: z.string().optional(),
          accessToken: z.string().optional(),
          refreshToken: z.string().optional(),
          tokenExpiresAt: z.date().optional(),
          scope: z.string().optional(),
          metadata: z.string().optional(),
          isActive: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await updateSocialMediaToken(id, data);
      }),

    deleteToken: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteSocialMediaToken(input.id);
        return { success: true };
      }),
  }),

  merchant: router({
    saveSettings: protectedProcedure
      .input(
        z.object({
          deliveryProvider: z.enum(["ecom_delivery", "dhd_ecotrack", "none"]).optional(),
          deliveryApiKey: z.string().optional(),
          deliveryApiToken: z.string().optional(),
          bankAccountNumber: z.string().optional(),
          bankRibNumber: z.string().optional(),
          whatsappNumber: z.string().optional(),
          satimMerchantId: z.string().optional(),
          satimApiKey: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await saveMerchantSettings({
          userId: ctx.user.id,
          ...input,
        });
      }),

    getSettings: protectedProcedure.query(async ({ ctx }) => {
      return await getMerchantSettings(ctx.user.id);
    }),

    updateSettings: protectedProcedure
      .input(
        z.object({
          deliveryProvider: z.enum(["ecom_delivery", "dhd_ecotrack", "none"]).optional(),
          deliveryApiKey: z.string().optional(),
          deliveryApiToken: z.string().optional(),
          bankAccountNumber: z.string().optional(),
          bankRibNumber: z.string().optional(),
          whatsappNumber: z.string().optional(),
          satimMerchantId: z.string().optional(),
          satimApiKey: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await updateMerchantSettings(ctx.user.id, input);
      }),
  }),

  oauth: oauthRouter,
  payments: paymentsRouter,
  delivery: deliveryRouter,
});

export type AppRouter = typeof appRouter;
