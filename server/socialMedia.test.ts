import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import {
  saveSocialMediaToken,
  getSocialMediaTokens,
  getSocialMediaToken,
  updateSocialMediaToken,
  deleteSocialMediaToken,
  saveMerchantSettings,
  getMerchantSettings,
  updateMerchantSettings,
} from './db';

// Mock user ID for testing
const TEST_USER_ID = 1;

describe('Social Media Tokens', () => {
  let tokenId: number;

  it('should save a social media token', async () => {
    const token = await saveSocialMediaToken({
      userId: TEST_USER_ID,
      platform: 'facebook',
      pageId: 'page123',
      pageName: 'Test Page',
      accessToken: 'token123',
      refreshToken: 'refresh123',
      scope: 'pages_manage_metadata',
    });

    expect(token).toBeDefined();
    expect(token.platform).toBe('facebook');
    expect(token.pageId).toBe('page123');
    tokenId = token.id;
  });

  it('should get all social media tokens for a user', async () => {
    const tokens = await getSocialMediaTokens(TEST_USER_ID);
    expect(Array.isArray(tokens)).toBe(true);
    expect(tokens.length).toBeGreaterThan(0);
  });

  it('should get a specific social media token', async () => {
    const token = await getSocialMediaToken(TEST_USER_ID, 'facebook');
    expect(token).toBeDefined();
    expect(token?.platform).toBe('facebook');
  });

  it('should update a social media token', async () => {
    const updated = await updateSocialMediaToken(tokenId, {
      pageName: 'Updated Page Name',
      isActive: 0,
    });

    expect(updated.pageName).toBe('Updated Page Name');
    expect(updated.isActive).toBe(0);
  });

  it('should delete a social media token', async () => {
    await deleteSocialMediaToken(tokenId);
    const tokens = await getSocialMediaTokens(TEST_USER_ID);
    const deleted = tokens.find(t => t.id === tokenId);
    expect(deleted).toBeUndefined();
  });
});

describe('Merchant Settings', () => {
  it('should save merchant settings', async () => {
    const settings = await saveMerchantSettings({
      userId: TEST_USER_ID,
      deliveryProvider: 'ecom_delivery',
      deliveryApiKey: 'key123',
      bankAccountNumber: '123456789',
      bankRibNumber: 'RIB123',
      whatsappNumber: '+213123456789',
      satimMerchantId: 'merchant123',
    });

    expect(settings).toBeDefined();
    expect(settings.deliveryProvider).toBe('ecom_delivery');
    expect(settings.bankAccountNumber).toBe('123456789');
  });

  it('should get merchant settings', async () => {
    const settings = await getMerchantSettings(TEST_USER_ID);
    expect(settings).toBeDefined();
    expect(settings?.userId).toBe(TEST_USER_ID);
  });

  it('should update merchant settings', async () => {
    const updated = await updateMerchantSettings(TEST_USER_ID, {
      deliveryProvider: 'dhd_ecotrack',
      whatsappNumber: '+213987654321',
    });

    expect(updated.deliveryProvider).toBe('dhd_ecotrack');
    expect(updated.whatsappNumber).toBe('+213987654321');
  });
});
