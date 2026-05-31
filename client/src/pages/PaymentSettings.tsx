import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { trpc } from '@/lib/trpc';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function PaymentSettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    satimMerchantId: '',
    satimApiKey: '',
    bankAccountNumber: '',
    bankRibNumber: '',
  });

  const { data: settings, isLoading: isLoadingSettings } = trpc.merchant.getSettings.useQuery();
  const updateMutation = trpc.merchant.updateSettings.useMutation();

  useEffect(() => {
    if (settings) {
      setFormData({
        satimMerchantId: settings.satimMerchantId || '',
        satimApiKey: settings.satimApiKey || '',
        bankAccountNumber: settings.bankAccountNumber || '',
        bankRibNumber: settings.bankRibNumber || '',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await updateMutation.mutateAsync({
        satimMerchantId: formData.satimMerchantId || undefined,
        satimApiKey: formData.satimApiKey || undefined,
        bankAccountNumber: formData.bankAccountNumber || undefined,
        bankRibNumber: formData.bankRibNumber || undefined,
      });

      toast.success('Payment settings updated successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update payment settings');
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
        <h1 className="text-3xl font-bold tracking-tight">Payment Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure your payment methods and gateways
        </p>
      </div>

      <div className="space-y-6">
        {/* SATIM Payment Gateway */}
        <Card>
          <CardHeader>
            <CardTitle>SATIM Payment Gateway</CardTitle>
            <CardDescription>
              Configure your SATIM merchant credentials for online payments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="satimMerchantId">Merchant ID</Label>
                <Input
                  id="satimMerchantId"
                  name="satimMerchantId"
                  placeholder="Enter your SATIM merchant ID"
                  value={formData.satimMerchantId}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="satimApiKey">API Key</Label>
                <Input
                  id="satimApiKey"
                  name="satimApiKey"
                  type="password"
                  placeholder="Enter your SATIM API key"
                  value={formData.satimApiKey}
                  onChange={handleInputChange}
                />
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save SATIM Settings
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Manual Bank Transfer */}
        <Card>
          <CardHeader>
            <CardTitle>Manual Bank Transfer</CardTitle>
            <CardDescription>
              Configure your bank account for manual payment transfers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bankAccountNumber">Account Number</Label>
                <Input
                  id="bankAccountNumber"
                  name="bankAccountNumber"
                  placeholder="Enter your bank account number"
                  value={formData.bankAccountNumber}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bankRibNumber">RIB Number</Label>
                <Input
                  id="bankRibNumber"
                  name="bankRibNumber"
                  placeholder="Enter your RIB number"
                  value={formData.bankRibNumber}
                  onChange={handleInputChange}
                />
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Bank Details
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Payment Methods Info */}
        <Card>
          <CardHeader>
            <CardTitle>Available Payment Methods</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
              <div>
                <p className="font-medium">SATIM Payment Gateway</p>
                <p className="text-sm text-muted-foreground">
                  Online credit/debit card payments through SATIM
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
              <div>
                <p className="font-medium">Manual Bank Transfer</p>
                <p className="text-sm text-muted-foreground">
                  Direct bank transfers to your account
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
