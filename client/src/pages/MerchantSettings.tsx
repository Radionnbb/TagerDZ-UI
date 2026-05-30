import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, CheckCircle, Save } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { toast } from 'sonner';

export default function MerchantSettings() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    deliveryProvider: 'none' as 'ecom_delivery' | 'dhd_ecotrack' | 'none',
    deliveryApiKey: '',
    deliveryApiToken: '',
    bankAccountNumber: '',
    bankRibNumber: '',
    whatsappNumber: '',
    satimMerchantId: '',
    satimApiKey: '',
  });

  // Queries and Mutations
  const merchantSettings = trpc.merchant.getSettings.useQuery();
  const saveSettingsMutation = trpc.merchant.saveSettings.useMutation({
    onSuccess: () => {
      toast.success('تم حفظ الإعدادات بنجاح');
      merchantSettings.refetch();
      setIsEditing(false);
    },
    onError: (error) => {
      toast.error(`خطأ: ${error.message}`);
    },
  });

  const updateSettingsMutation = trpc.merchant.updateSettings.useMutation({
    onSuccess: () => {
      toast.success('تم تحديث الإعدادات بنجاح');
      merchantSettings.refetch();
      setIsEditing(false);
    },
    onError: (error) => {
      toast.error(`خطأ: ${error.message}`);
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">يرجى تسجيل الدخول</p>
      </div>
    );
  }

  const handleSave = async () => {
    if (merchantSettings.data) {
      await updateSettingsMutation.mutateAsync(formData);
    } else {
      await saveSettingsMutation.mutateAsync(formData);
    }
  };

  const handleEdit = () => {
    if (merchantSettings.data) {
      setFormData({
        deliveryProvider: merchantSettings.data.deliveryProvider || 'none',
        deliveryApiKey: merchantSettings.data.deliveryApiKey || '',
        deliveryApiToken: merchantSettings.data.deliveryApiToken || '',
        bankAccountNumber: merchantSettings.data.bankAccountNumber || '',
        bankRibNumber: merchantSettings.data.bankRibNumber || '',
        whatsappNumber: merchantSettings.data.whatsappNumber || '',
        satimMerchantId: merchantSettings.data.satimMerchantId || '',
        satimApiKey: merchantSettings.data.satimApiKey || '',
      });
    }
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">إعدادات التاجر</h1>
          <p className="text-gray-600">إدارة إعدادات الدفع والتوصيل والحساب البنكي</p>
        </div>

        {merchantSettings.isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : !isEditing ? (
          // View Mode
          <div className="space-y-6">
            {merchantSettings.data ? (
              <>
                {/* Delivery Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>خدمة التوصيل</CardTitle>
                    <CardDescription>إعدادات خدمة التوصيل</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">مزود الخدمة</label>
                      <p className="text-gray-900 mt-2 capitalize">
                        {merchantSettings.data.deliveryProvider === 'none'
                          ? 'لم يتم التحديد'
                          : merchantSettings.data.deliveryProvider}
                      </p>
                    </div>
                    {merchantSettings.data.deliveryApiKey && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">مفتاح API</label>
                        <p className="text-gray-900 mt-2">
                          {merchantSettings.data.deliveryApiKey.slice(0, 10)}...
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Bank Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>البيانات البنكية</CardTitle>
                    <CardDescription>معلومات الحساب البنكي</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {merchantSettings.data.bankAccountNumber && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">رقم الحساب</label>
                        <p className="text-gray-900 mt-2">
                          ****{merchantSettings.data.bankAccountNumber.slice(-4)}
                        </p>
                      </div>
                    )}
                    {merchantSettings.data.bankRibNumber && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">رقم RIB</label>
                        <p className="text-gray-900 mt-2">
                          ****{merchantSettings.data.bankRibNumber.slice(-4)}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Contact Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>معلومات التواصل</CardTitle>
                    <CardDescription>معلومات التواصل الخاصة بك</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {merchantSettings.data.whatsappNumber && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">رقم WhatsApp</label>
                        <p className="text-gray-900 mt-2">{merchantSettings.data.whatsappNumber}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* SATIM Settings */}
                {merchantSettings.data.satimMerchantId && (
                  <Card>
                    <CardHeader>
                      <CardTitle>إعدادات SATIM</CardTitle>
                      <CardDescription>معلومات بوابة الدفع SATIM</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">معرف التاجر</label>
                        <p className="text-gray-900 mt-2">
                          {merchantSettings.data.satimMerchantId}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Button onClick={handleEdit} className="w-full">
                  تعديل الإعدادات
                </Button>
              </>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">لم تقم بإعداد بيانات التاجر بعد</p>
                  <Button onClick={handleEdit}>إضافة الإعدادات</Button>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          // Edit Mode
          <Card>
            <CardHeader>
              <CardTitle>تعديل إعدادات التاجر</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Delivery Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">خدمة التوصيل</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">مزود الخدمة</label>
                    <Select
                      value={formData.deliveryProvider}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          deliveryProvider: value as any,
                        })
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">لم يتم التحديد</SelectItem>
                        <SelectItem value="ecom_delivery">Ecom Delivery</SelectItem>
                        <SelectItem value="dhd_ecotrack">DHD EcoTrack</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">مفتاح API</label>
                    <Input
                      type="password"
                      placeholder="أدخل مفتاح API"
                      value={formData.deliveryApiKey}
                      onChange={(e) =>
                        setFormData({ ...formData, deliveryApiKey: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">رمز API</label>
                    <Input
                      type="password"
                      placeholder="أدخل رمز API"
                      value={formData.deliveryApiToken}
                      onChange={(e) =>
                        setFormData({ ...formData, deliveryApiToken: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Bank Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">البيانات البنكية</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">رقم الحساب</label>
                    <Input
                      placeholder="أدخل رقم الحساب"
                      value={formData.bankAccountNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, bankAccountNumber: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">رقم RIB</label>
                    <Input
                      placeholder="أدخل رقم RIB"
                      value={formData.bankRibNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, bankRibNumber: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">معلومات التواصل</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">رقم WhatsApp</label>
                    <Input
                      placeholder="+213123456789"
                      value={formData.whatsappNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, whatsappNumber: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* SATIM Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">إعدادات SATIM</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">معرف التاجر</label>
                    <Input
                      placeholder="أدخل معرف التاجر"
                      value={formData.satimMerchantId}
                      onChange={(e) =>
                        setFormData({ ...formData, satimMerchantId: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">مفتاح API</label>
                    <Input
                      type="password"
                      placeholder="أدخل مفتاح API"
                      value={formData.satimApiKey}
                      onChange={(e) =>
                        setFormData({ ...formData, satimApiKey: e.target.value })
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  إلغاء
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={saveSettingsMutation.isPending || updateSettingsMutation.isPending}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saveSettingsMutation.isPending || updateSettingsMutation.isPending
                    ? 'جاري الحفظ...'
                    : 'حفظ'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
