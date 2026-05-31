/**
 * Delivery tRPC Router
 * Handles shipment creation and tracking
 */

import { router, protectedProcedure } from '../_core/trpc';
import { z } from 'zod';
import { createDeliveryProvider } from '../delivery-helpers';
import { getMerchantSettings } from '../db';

export const deliveryRouter = router({
  /**
   * Create shipment
   */
  createShipment: protectedProcedure
    .input(
      z.object({
        orderId: z.string(),
        customerName: z.string(),
        customerPhone: z.string(),
        customerAddress: z.string(),
        customerCity: z.string(),
        customerWilaya: z.string(),
        items: z.array(
          z.object({
            name: z.string(),
            quantity: z.number().positive(),
            weight: z.number().optional(),
          })
        ),
        totalAmount: z.number().positive(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.deliveryProvider || settings.deliveryProvider === 'none') {
          throw new Error('Delivery provider not configured');
        }

        if (!settings.deliveryApiKey) {
          throw new Error('Delivery API key not configured');
        }

        // Create delivery provider instance
        const provider = createDeliveryProvider(settings.deliveryProvider as any, {
          apiKey: settings.deliveryApiKey,
          apiToken: settings.deliveryApiToken || undefined,
          apiUrl: '',
        });

        // Create shipment
        const shipment = await provider.createShipment({
          orderId: input.orderId,
          customerName: input.customerName,
          customerPhone: input.customerPhone,
          customerAddress: input.customerAddress,
          customerCity: input.customerCity,
          customerWilaya: input.customerWilaya,
          items: input.items,
          totalAmount: input.totalAmount,
          notes: input.notes,
        });

        return shipment;
      } catch (error) {
        console.error('Shipment creation error:', error);
        throw error;
      }
    }),

  /**
   * Track shipment
   */
  trackShipment: protectedProcedure
    .input(
      z.object({
        trackingNumber: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.deliveryProvider || settings.deliveryProvider === 'none') {
          throw new Error('Delivery provider not configured');
        }

        if (!settings.deliveryApiKey) {
          throw new Error('Delivery API key not configured');
        }

        // Create delivery provider instance
        const provider = createDeliveryProvider(settings.deliveryProvider as any, {
          apiKey: settings.deliveryApiKey,
          apiToken: settings.deliveryApiToken || undefined,
          apiUrl: '',
        });

        // Track shipment
        const tracking = await provider.trackShipment(input.trackingNumber);

        return tracking;
      } catch (error) {
        console.error('Shipment tracking error:', error);
        throw error;
      }
    }),

  /**
   * Cancel shipment
   */
  cancelShipment: protectedProcedure
    .input(
      z.object({
        trackingNumber: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Get merchant settings
        const settings = await getMerchantSettings(ctx.user.id);

        if (!settings?.deliveryProvider || settings.deliveryProvider === 'none') {
          throw new Error('Delivery provider not configured');
        }

        if (!settings.deliveryApiKey) {
          throw new Error('Delivery API key not configured');
        }

        // Create delivery provider instance
        const provider = createDeliveryProvider(settings.deliveryProvider as any, {
          apiKey: settings.deliveryApiKey,
          apiToken: settings.deliveryApiToken || undefined,
          apiUrl: '',
        });

        // Cancel shipment
        const cancellation = await provider.cancelShipment(input.trackingNumber);

        return cancellation;
      } catch (error) {
        console.error('Shipment cancellation error:', error);
        throw error;
      }
    }),
});
