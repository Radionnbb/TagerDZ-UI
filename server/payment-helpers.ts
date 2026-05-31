/**
 * Payment Integration Helpers
 * Handles payment gateway integrations (SATIM, etc.)
 */

export interface PaymentConfig {
  merchantId: string;
  apiKey: string;
  apiUrl: string;
}

export interface PaymentRequest {
  amount: number;
  currency: string;
  orderId: string;
  description: string;
  customerEmail?: string;
  customerPhone?: string;
  returnUrl: string;
}

export interface PaymentResponse {
  transactionId: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  paymentUrl?: string;
  message: string;
}

/**
 * SATIM Payment Gateway Integration
 */
export class SATIMPaymentGateway {
  private merchantId: string;
  private apiKey: string;
  private apiUrl: string;

  constructor(config: PaymentConfig) {
    this.merchantId = config.merchantId;
    this.apiKey = config.apiKey;
    this.apiUrl = config.apiUrl || 'https://payment.satim.dz/api';
  }

  /**
   * Create payment request
   */
  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const payload = {
        merchant_id: this.merchantId,
        amount: Math.round(request.amount * 100), // Convert to cents
        currency: request.currency || 'DZD',
        order_id: request.orderId,
        description: request.description,
        customer_email: request.customerEmail,
        customer_phone: request.customerPhone,
        return_url: request.returnUrl,
        timestamp: Math.floor(Date.now() / 1000),
      };

      // Generate signature
      const signature = this.generateSignature(payload);

      const response = await fetch(`${this.apiUrl}/payment/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Signature': signature,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`SATIM API error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        transactionId: data.transaction_id,
        status: data.status || 'pending',
        paymentUrl: data.payment_url,
        message: data.message || 'Payment request created successfully',
      };
    } catch (error) {
      console.error('SATIM payment creation error:', error);
      throw error;
    }
  }

  /**
   * Verify payment
   */
  async verifyPayment(transactionId: string): Promise<PaymentResponse> {
    try {
      const payload = {
        merchant_id: this.merchantId,
        transaction_id: transactionId,
        timestamp: Math.floor(Date.now() / 1000),
      };

      const signature = this.generateSignature(payload);

      const response = await fetch(`${this.apiUrl}/payment/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Signature': signature,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`SATIM verification error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        transactionId: data.transaction_id,
        status: data.status,
        message: data.message || 'Payment verified',
      };
    } catch (error) {
      console.error('SATIM payment verification error:', error);
      throw error;
    }
  }

  /**
   * Refund payment
   */
  async refundPayment(transactionId: string, amount?: number): Promise<PaymentResponse> {
    try {
      const payload = {
        merchant_id: this.merchantId,
        transaction_id: transactionId,
        amount: amount ? Math.round(amount * 100) : undefined,
        timestamp: Math.floor(Date.now() / 1000),
      };

      const signature = this.generateSignature(payload);

      const response = await fetch(`${this.apiUrl}/payment/refund`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Signature': signature,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`SATIM refund error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        transactionId: data.transaction_id,
        status: data.status,
        message: data.message || 'Refund processed',
      };
    } catch (error) {
      console.error('SATIM refund error:', error);
      throw error;
    }
  }

  /**
   * Generate HMAC signature for request
   */
  private generateSignature(payload: any): string {
    const crypto = require('crypto');
    const message = JSON.stringify(payload);
    return crypto
      .createHmac('sha256', this.apiKey)
      .update(message)
      .digest('hex');
  }
}

/**
 * Create SATIM payment gateway instance
 */
export function createSATIMGateway(merchantId: string, apiKey: string): SATIMPaymentGateway {
  return new SATIMPaymentGateway({
    merchantId,
    apiKey,
    apiUrl: process.env.SATIM_API_URL || 'https://payment.satim.dz/api',
  });
}

/**
 * Manual Payment (Bank Transfer) Handler
 */
export interface ManualPaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  bankAccountNumber: string;
  bankRibNumber: string;
}

export interface ManualPaymentResponse {
  status: 'pending' | 'verified' | 'failed';
  message: string;
  bankDetails: {
    accountNumber: string;
    ribNumber: string;
  };
}

/**
 * Process manual payment request
 */
export async function processManualPayment(
  request: ManualPaymentRequest
): Promise<ManualPaymentResponse> {
  try {
    // Validate bank details
    if (!request.bankAccountNumber || !request.bankRibNumber) {
      throw new Error('Bank account details are required');
    }

    // In a real scenario, you would:
    // 1. Store the payment request in database
    // 2. Send notification to merchant
    // 3. Wait for manual verification
    // 4. Update payment status

    return {
      status: 'pending',
      message: 'Manual payment request created. Please transfer the amount to the provided bank account.',
      bankDetails: {
        accountNumber: request.bankAccountNumber,
        ribNumber: request.bankRibNumber,
      },
    };
  } catch (error) {
    console.error('Manual payment processing error:', error);
    throw error;
  }
}

/**
 * Verify manual payment
 */
export async function verifyManualPayment(
  orderId: string,
  transactionReference: string
): Promise<ManualPaymentResponse> {
  try {
    // In a real scenario, you would:
    // 1. Check bank statement or payment processor
    // 2. Verify transaction reference
    // 3. Update payment status in database

    return {
      status: 'verified',
      message: 'Manual payment verified successfully',
      bankDetails: {
        accountNumber: '***',
        ribNumber: '***',
      },
    };
  } catch (error) {
    console.error('Manual payment verification error:', error);
    throw error;
  }
}
