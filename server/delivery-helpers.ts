/**
 * Delivery Integration Helpers
 * Handles delivery provider integrations (Ecom Delivery, DHD EcoTrack, etc.)
 */

export interface DeliveryConfig {
  apiKey: string;
  apiToken?: string;
  apiUrl: string;
}

export interface DeliveryRequest {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  customerWilaya: string;
  items: Array<{
    name: string;
    quantity: number;
    weight?: number;
  }>;
  totalAmount: number;
  notes?: string;
}

export interface DeliveryResponse {
  trackingNumber: string;
  status: 'pending' | 'confirmed' | 'picked_up' | 'in_transit' | 'delivered' | 'failed';
  estimatedDeliveryDate?: Date;
  message: string;
}

export interface TrackingInfo {
  trackingNumber: string;
  status: string;
  lastUpdate: Date;
  location?: string;
  estimatedDeliveryDate?: Date;
}

/**
 * Ecom Delivery Integration
 */
export class EcomDeliveryProvider {
  private apiKey: string;
  private apiUrl: string;

  constructor(config: DeliveryConfig) {
    this.apiKey = config.apiKey;
    this.apiUrl = config.apiUrl || 'https://api.ecom-delivery.com/v1';
  }

  /**
   * Create shipment
   */
  async createShipment(request: DeliveryRequest): Promise<DeliveryResponse> {
    try {
      const payload = {
        order_id: request.orderId,
        customer_name: request.customerName,
        customer_phone: request.customerPhone,
        customer_address: request.customerAddress,
        customer_city: request.customerCity,
        customer_wilaya: request.customerWilaya,
        items: request.items,
        total_amount: request.totalAmount,
        notes: request.notes,
      };

      const response = await fetch(`${this.apiUrl}/shipments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Ecom Delivery API error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        trackingNumber: data.tracking_number,
        status: data.status || 'pending',
        estimatedDeliveryDate: data.estimated_delivery_date
          ? new Date(data.estimated_delivery_date)
          : undefined,
        message: data.message || 'Shipment created successfully',
      };
    } catch (error) {
      console.error('Ecom Delivery shipment creation error:', error);
      throw error;
    }
  }

  /**
   * Track shipment
   */
  async trackShipment(trackingNumber: string): Promise<TrackingInfo> {
    try {
      const response = await fetch(`${this.apiUrl}/shipments/${trackingNumber}/track`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Ecom Delivery tracking error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        trackingNumber: data.tracking_number,
        status: data.status,
        lastUpdate: new Date(data.last_update),
        location: data.location,
        estimatedDeliveryDate: data.estimated_delivery_date
          ? new Date(data.estimated_delivery_date)
          : undefined,
      };
    } catch (error) {
      console.error('Ecom Delivery tracking error:', error);
      throw error;
    }
  }

  /**
   * Cancel shipment
   */
  async cancelShipment(trackingNumber: string): Promise<DeliveryResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/shipments/${trackingNumber}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Ecom Delivery cancellation error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        trackingNumber: data.tracking_number,
        status: data.status,
        message: data.message || 'Shipment cancelled successfully',
      };
    } catch (error) {
      console.error('Ecom Delivery cancellation error:', error);
      throw error;
    }
  }
}

/**
 * DHD EcoTrack Integration
 */
export class DHDEcoTrackProvider {
  private apiKey: string;
  private apiToken: string;
  private apiUrl: string;

  constructor(config: DeliveryConfig) {
    this.apiKey = config.apiKey;
    this.apiToken = config.apiToken || '';
    this.apiUrl = config.apiUrl || 'https://api.dhd-ecotrack.com/v1';
  }

  /**
   * Create shipment
   */
  async createShipment(request: DeliveryRequest): Promise<DeliveryResponse> {
    try {
      const payload = {
        order_id: request.orderId,
        customer_name: request.customerName,
        customer_phone: request.customerPhone,
        customer_address: request.customerAddress,
        customer_city: request.customerCity,
        customer_wilaya: request.customerWilaya,
        items: request.items,
        total_amount: request.totalAmount,
        notes: request.notes,
      };

      const response = await fetch(`${this.apiUrl}/shipments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': this.apiKey,
          'X-API-Token': this.apiToken,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`DHD EcoTrack API error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        trackingNumber: data.tracking_number,
        status: data.status || 'pending',
        estimatedDeliveryDate: data.estimated_delivery_date
          ? new Date(data.estimated_delivery_date)
          : undefined,
        message: data.message || 'Shipment created successfully',
      };
    } catch (error) {
      console.error('DHD EcoTrack shipment creation error:', error);
      throw error;
    }
  }

  /**
   * Track shipment
   */
  async trackShipment(trackingNumber: string): Promise<TrackingInfo> {
    try {
      const response = await fetch(`${this.apiUrl}/shipments/${trackingNumber}/track`, {
        method: 'GET',
        headers: {
          'X-API-Key': this.apiKey,
          'X-API-Token': this.apiToken,
        },
      });

      if (!response.ok) {
        throw new Error(`DHD EcoTrack tracking error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        trackingNumber: data.tracking_number,
        status: data.status,
        lastUpdate: new Date(data.last_update),
        location: data.location,
        estimatedDeliveryDate: data.estimated_delivery_date
          ? new Date(data.estimated_delivery_date)
          : undefined,
      };
    } catch (error) {
      console.error('DHD EcoTrack tracking error:', error);
      throw error;
    }
  }

  /**
   * Cancel shipment
   */
  async cancelShipment(trackingNumber: string): Promise<DeliveryResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/shipments/${trackingNumber}/cancel`, {
        method: 'POST',
        headers: {
          'X-API-Key': this.apiKey,
          'X-API-Token': this.apiToken,
        },
      });

      if (!response.ok) {
        throw new Error(`DHD EcoTrack cancellation error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        trackingNumber: data.tracking_number,
        status: data.status,
        message: data.message || 'Shipment cancelled successfully',
      };
    } catch (error) {
      console.error('DHD EcoTrack cancellation error:', error);
      throw error;
    }
  }
}

/**
 * Create delivery provider instance
 */
export function createDeliveryProvider(
  provider: 'ecom_delivery' | 'dhd_ecotrack',
  config: DeliveryConfig
) {
  if (provider === 'ecom_delivery') {
    return new EcomDeliveryProvider(config);
  } else if (provider === 'dhd_ecotrack') {
    return new DHDEcoTrackProvider(config);
  } else {
    throw new Error(`Unknown delivery provider: ${provider}`);
  }
}
