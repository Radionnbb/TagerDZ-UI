import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { trpc } from '@/lib/trpc';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function DeliverySettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    deliveryProvider: 'none',
    deliveryApiKey: '',
    deliveryApiToken: '',
    whatsappNumber: '',
  });

  const { data: settings, isLoading: isLoadingSettings } = trpc.merchant.getSettings.useQuery();
  const updateMutation = trpc.merchant.updateSettings.useMutation();

  useEffect(() => {
    if (settings) {
      setFormData({
        deliveryProvider: settings.deliveryProvider || 'none',
        deliveryApiKey: settings.deliveryApiKey || '',
        deliveryApiToken: settings.deliveryApiToken || '',
        whatsappNumber: settings.whatsappNumber || '',
      });
    }
  }, [settings]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProviderChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      deliveryProvider: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await updateMutation.mutateAsync({
        deliveryProvider: formData.deliveryProvider as any,
        deliveryApiKey: formData.deliveryApiKey || undefined,
        deliveryApiToken: formData.deliveryApiToken || undefined,
        whatsappNumber: formData.whatsappNumber || undefined,
      });

      toast.success('Delivery settings updated successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update delivery settings');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingSettings) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Delivery Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure your delivery providers and logistics
        </p>
      </div>

      <div className="space-y-6">
        {/* Delivery Provider Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Delivery Provider</CardTitle>
            <CardDescription>
              Select your preferred delivery provider
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="deliveryProvider">Provider</Label>
                <Select value={formData.deliveryProvider} onValueChange={handleProviderChange}>
                  <SelectTrigger id="deliveryProvider">
                    <SelectValue placeholder="Select a delivery provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="ecom_delivery">Ecom Delivery</SelectItem>
                    <SelectItem value="dhd_ecotrack">DHD EcoTrack</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.deliveryProvider !== 'none' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="deliveryApiKey">API Key</Label>
                    <Input
                      id="deliveryApiKey"
                      name="deliveryApiKey"
                      placeholder="Enter your delivery provider API key"
                      value={formData.deliveryApiKey}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deliveryApiToken">API Token (Optional)</Label>
                    <Input
                      id="deliveryApiToken"
                      name="deliveryApiToken"
                      type="password"
                      placeholder="Enter your delivery provider API token"
                      value={formData.deliveryApiToken}
                      onChange={handleInputChange}
                    />
                  </div>
                </>
              )}

              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Delivery Settings
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* WhatsApp Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>WhatsApp Integration</CardTitle>
            <CardDescription>
              Configure your WhatsApp number for customer communication
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                <Input
                  id="whatsappNumber"
                  name="whatsappNumber"
                  placeholder="Enter your WhatsApp number (e.g., +213123456789)"
                  value={formData.whatsappNumber}
                  onChange={handleInputChange}
                />
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save WhatsApp Settings
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Supported Providers Info */}
        <Card>
          <CardHeader>
            <CardTitle>Supported Delivery Providers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
              <div>
                <p className="font-medium">Ecom Delivery</p>
                <p className="text-sm text-muted-foreground">
                  Fast and reliable delivery service across Algeria
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
              <div>
                <p className="font-medium">DHD EcoTrack</p>
                <p className="text-sm text-muted-foreground">
                  Eco-friendly delivery with real-time tracking
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
