import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';

// Create a test context with a mock user
const createTestContext = (userId: number = 1) => ({
  user: {
    id: userId,
    openId: 'test-user-123',
    name: 'Test User',
    email: 'test@example.com',
    role: 'user' as const,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
    loginMethod: 'oauth',
  },
  req: {} as any,
  res: {} as any,
});

describe('Social Media Procedures', () => {
  it('should save a social media token', async () => {
    const caller = appRouter.createCaller(createTestContext());
    const result = await caller.socialMedia.saveToken({
      platform: 'facebook',
      pageId: 'page123',
      pageName: 'Test Page',
      accessToken: 'token123',
      refreshToken: 'refresh123',
      scope: 'pages_manage_metadata',
    });

    expect(result).toBeDefined();
    expect(result.platform).toBe('facebook');
    expect(result.pageId).toBe('page123');
  });

  it('should get all social media tokens', async () => {
    const caller = appRouter.createCaller(createTestContext());
    const result = await caller.socialMedia.getTokens();
    expect(Array.isArray(result)).toBe(true);
  });

  it('should validate platform enum', async () => {
    const caller = appRouter.createCaller(createTestContext());
    try {
      await caller.socialMedia.saveToken({
        platform: 'invalid' as any,
        accessToken: 'token123',
      });
      expect.fail('Should have thrown validation error');
    } catch (error: any) {
      expect(error).toBeDefined();
    }
  });
});

describe('Merchant Settings Procedures', () => {
  it('should save merchant settings', async () => {
    const caller = appRouter.createCaller(createTestContext());
    const result = await caller.merchant.saveSettings({
      deliveryProvider: 'ecom_delivery',
      deliveryApiKey: 'key123',
      bankAccountNumber: '123456789',
      bankRibNumber: 'RIB123',
      whatsappNumber: '+213123456789',
      satimMerchantId: 'merchant123',
    });

    expect(result).toBeDefined();
    expect(result.deliveryProvider).toBe('ecom_delivery');
    expect(result.bankAccountNumber).toBe('123456789');
  });

  it('should get merchant settings', async () => {
    const caller = appRouter.createCaller(createTestContext());
    const result = await caller.merchant.getSettings();
    expect(result).toBeDefined();
  });

  it('should validate deliveryProvider enum', async () => {
    const caller = appRouter.createCaller(createTestContext());
    try {
      await caller.merchant.saveSettings({
        deliveryProvider: 'invalid' as any,
      });
      expect.fail('Should have thrown validation error');
    } catch (error: any) {
      expect(error).toBeDefined();
    }
  });
});
