/**
 * Payments tRPC Router
 * Handles payment processing and verification
 */

import { router, protectedProcedure } from '../_core/trpc';
import { z } from 'zod';
import { createSATIMGateway, processManualPayment, verifyManualPayment } from '../payment-helpers';
import { getMerchantSettings } from '../db';

export const paymentsRouter = router({
  /**
   * Create SATIM payment
   */
  createSATIMPayment: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        amount: z.number().positive(),
        description: z.string(),
        customerEmail: z.string().email().optional(),
        customerPhone: z.string().optional(),
        returnUrl: z.string().url(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.satimMerchantId || !settings?.satimApiKey) {
          throw new Error('SATIM credentials not configured');
        }

        // Create SATIM gateway instance
        const gateway = createSATIMGateway(settings.satimMerchantId, settings.satimApiKey);

        // Create payment
        const payment = await gateway.createPayment({
          amount: input.amount,
          currency: 'DZD',
          orderId: input.orderId,
          description: input.description,
          customerEmail: input.customerEmail,
          customerPhone: input.customerPhone,
          returnUrl: input.returnUrl,
        });

        return payment;
      } catch (error) {
        console.error('SATIM payment creation error:', error);
        throw error;
      }
    }),

  /**
   * Verify SATIM payment
   */
  verifySATIMPayment: protectedProcedure
    .input(
      z.object({
        transactionId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.satimMerchantId || !settings?.satimApiKey) {
          throw new Error('SATIM credentials not configured');
        }

        // Create SATIM gateway instance
        const gateway = createSATIMGateway(settings.satimMerchantId, settings.satimApiKey);

        // Verify payment
        const payment = await gateway.verifyPayment(input.transactionId);

        return payment;
      } catch (error) {
        console.error('SATIM payment verification error:', error);
        throw error;
      }
    }),

  /**
   * Refund SATIM payment
   */
  refundSATIMPayment: protectedProcedure
    .input(
      z.object({
        transactionId: z.string(),
        amount: z.number().positive().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.satimMerchantId || !settings?.satimApiKey) {
          throw new Error('SATIM credentials not configured');
        }

        // Create SATIM gateway instance
        const gateway = createSATIMGateway(settings.satimMerchantId, settings.satimApiKey);

        // Refund payment
        const refund = await gateway.refundPayment(input.transactionId, input.amount);

        return refund;
      } catch (error) {
        console.error('SATIM payment refund error:', error);
        throw error;
      }
    }),

  /**
   * Create manual payment request
   */
  createManualPayment: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        amount: z.number().positive(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.bankAccountNumber || !settings?.bankRibNumber) {
          throw new Error('Bank account details not configured');
        }

        // Process manual payment
        const payment = await processManualPayment({
          orderId: input.orderId,
          amount: input.amount,
          currency: 'DZD',
          bankAccountNumber: settings.bankAccountNumber,
          bankRibNumber: settings.bankRibNumber,
        });

        return payment;
      } catch (error) {
        console.error('Manual payment creation error:', error);
        throw error;
      }
    }),

  /**
   * Verify manual payment
   */
  verifyManualPayment: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        transactionReference: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Verify manual payment
        const payment = await verifyManualPayment(input.orderId, input.transactionReference);

        return payment;
      } catch (error) {
        console.error('Manual payment verification error:', error);
        throw error;
      }
    }),
});
