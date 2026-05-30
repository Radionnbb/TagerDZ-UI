import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, CheckCircle, Settings, Link as LinkIcon } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

export default function SettingsDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('social-media');

  // Queries
  const socialMediaTokens = trpc.socialMedia.getTokens.useQuery();
  const merchantSettings = trpc.merchant.getSettings.useQuery();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">يرجى تسجيل الدخول</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">الإعدادات</h1>
          <p className="text-gray-600">إدارة التكاملات والإعدادات الخاصة بمتجرك</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="social-media">وسائط التواصل</TabsTrigger>
            <TabsTrigger value="merchant">إعدادات التاجر</TabsTrigger>
            <TabsTrigger value="account">الحساب</TabsTrigger>
          </TabsList>

          {/* Social Media Tab */}
          <TabsContent value="social-media" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>وسائط التواصل الاجتماعي</CardTitle>
                <CardDescription>
                  ربط حساباتك على وسائط التواصل الاجتماعي
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialMediaTokens.isLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </div>
                ) : socialMediaTokens.data && socialMediaTokens.data.length > 0 ? (
                  <div className="space-y-3">
                    {socialMediaTokens.data.map((token) => (
                      <div
                        key={token.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-gray-900 capitalize">
                              {token.platform}
                            </p>
                            <p className="text-sm text-gray-600">
                              {token.pageName || 'صفحة مرتبطة'}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          تحديث
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">لم تقم بربط أي حسابات بعد</p>
                    <Button>
                      <LinkIcon className="w-4 h-4 mr-2" />
                      ربط حساب جديد
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Platforms Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['Facebook', 'Instagram', 'TikTok', 'Telegram', 'WhatsApp'].map((platform) => (
                <Card key={platform} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <LinkIcon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-2">{platform}</h3>
                    <Button variant="outline" size="sm" className="w-full">
                      الربط
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Merchant Settings Tab */}
          <TabsContent value="merchant" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات التاجر</CardTitle>
                <CardDescription>
                  إدارة إعدادات الدفع والتوصيل والحساب البنكي
                </CardDescription>
              </CardHeader>
              <CardContent>
                {merchantSettings.isLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </div>
                ) : merchantSettings.data ? (
                  <div className="space-y-6">
                    {/* Delivery Settings */}
                    <div className="border-b pb-6">
                      <h3 className="font-medium text-gray-900 mb-4">خدمة التوصيل</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700">
                            مزود الخدمة
                          </label>
                          <p className="text-gray-600 mt-1">
                            {merchantSettings.data.deliveryProvider || 'لم يتم التحديد'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bank Settings */}
                    <div className="border-b pb-6">
                      <h3 className="font-medium text-gray-900 mb-4">البيانات البنكية</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700">
                            رقم الحساب
                          </label>
                          <p className="text-gray-600 mt-1">
                            {merchantSettings.data.bankAccountNumber
                              ? `****${merchantSettings.data.bankAccountNumber.slice(-4)}`
                              : 'لم يتم التحديد'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Contact Settings */}
                    <div>
                      <h3 className="font-medium text-gray-900 mb-4">معلومات التواصل</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700">
                            رقم WhatsApp
                          </label>
                          <p className="text-gray-600 mt-1">
                            {merchantSettings.data.whatsappNumber || 'لم يتم التحديد'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      تعديل الإعدادات
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">لم تقم بإعداد بيانات التاجر بعد</p>
                    <Button>
                      <Settings className="w-4 h-4 mr-2" />
                      إضافة الإعدادات
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Tab */}
          <TabsContent value="account" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>معلومات الحساب</CardTitle>
                <CardDescription>
                  عرض ومراجعة معلومات حسابك
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">الاسم</label>
                  <p className="text-gray-900 mt-1">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">البريد الإلكتروني</label>
                  <p className="text-gray-900 mt-1">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">الدور</label>
                  <p className="text-gray-900 mt-1 capitalize">{user.role}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
