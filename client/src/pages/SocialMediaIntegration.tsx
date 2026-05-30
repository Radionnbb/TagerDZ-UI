import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertCircle, CheckCircle, Trash2, RefreshCw } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { toast } from 'sonner';

const PLATFORMS = [
  { id: 'facebook', name: 'Facebook', icon: '📘', color: 'bg-blue-600' },
  { id: 'instagram', name: 'Instagram', icon: '📷', color: 'bg-pink-600' },
  { id: 'tiktok', name: 'TikTok', icon: '🎵', color: 'bg-black' },
  { id: 'telegram', name: 'Telegram', icon: '✈️', color: 'bg-blue-500' },
  { id: 'whatsapp', name: 'WhatsApp', icon: '💬', color: 'bg-green-600' },
];

export default function SocialMediaIntegration() {
  const { user } = useAuth();
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    pageId: '',
    pageName: '',
    accessToken: '',
    refreshToken: '',
    scope: '',
  });

  // Queries and Mutations
  const socialMediaTokens = trpc.socialMedia.getTokens.useQuery();
  const saveTokenMutation = trpc.socialMedia.saveToken.useMutation({
    onSuccess: () => {
      toast.success('تم حفظ التوكن بنجاح');
      socialMediaTokens.refetch();
      setIsDialogOpen(false);
      setFormData({ pageId: '', pageName: '', accessToken: '', refreshToken: '', scope: '' });
      setSelectedPlatform(null);
    },
    onError: (error) => {
      toast.error(`خطأ: ${error.message}`);
    },
  });

  const deleteTokenMutation = trpc.socialMedia.deleteToken.useMutation({
    onSuccess: () => {
      toast.success('تم حذف التوكن بنجاح');
      socialMediaTokens.refetch();
    },
    onError: (error) => {
      toast.error(`خطأ: ${error.message}`);
    },
  });

  const updateTokenMutation = trpc.socialMedia.updateToken.useMutation({
    onSuccess: () => {
      toast.success('تم تحديث التوكن بنجاح');
      socialMediaTokens.refetch();
      setIsDialogOpen(false);
      setFormData({ pageId: '', pageName: '', accessToken: '', refreshToken: '', scope: '' });
      setSelectedPlatform(null);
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

  const handleSaveToken = async () => {
    if (!selectedPlatform || !formData.accessToken) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const connectedPlatforms = getConnectedPlatforms();
    const existingToken = connectedPlatforms[selectedPlatform];

    if (existingToken) {
      // Update existing token
      await updateTokenMutation.mutateAsync({
        id: existingToken.id,
        platform: selectedPlatform as any,
        pageId: formData.pageId || undefined,
        pageName: formData.pageName || undefined,
        accessToken: formData.accessToken,
        refreshToken: formData.refreshToken || undefined,
        scope: formData.scope || undefined,
      });
    } else {
      // Create new token
      await saveTokenMutation.mutateAsync({
        platform: selectedPlatform as any,
        pageId: formData.pageId || undefined,
        pageName: formData.pageName || undefined,
        accessToken: formData.accessToken,
        refreshToken: formData.refreshToken || undefined,
        scope: formData.scope || undefined,
      });
    }
  };

  const handleDeleteToken = async (tokenId: number) => {
    if (confirm('هل أنت متأكد من حذف هذا التوكن؟')) {
      await deleteTokenMutation.mutateAsync({ id: tokenId });
    }
  };

  const getConnectedPlatforms = () => {
    return socialMediaTokens.data?.reduce((acc, token) => {
      acc[token.platform] = token;
      return acc;
    }, {} as Record<string, any>) || {};
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">تكاملات وسائط التواصل</h1>
          <p className="text-gray-600">ربط حساباتك على وسائط التواصل الاجتماعي</p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {PLATFORMS.map((platform) => {
            const connectedPlatforms = getConnectedPlatforms();
            const isConnected = connectedPlatforms[platform.id];
            return (
              <Card
                key={platform.id}
                className={`cursor-pointer transition-all ${
                  isConnected ? 'border-green-200 bg-green-50' : 'hover:shadow-md'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${platform.color} rounded-lg flex items-center justify-center text-2xl`}>
                        {platform.icon}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{platform.name}</h3>
                        {isConnected && (
                          <p className="text-sm text-green-600 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            متصل
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {isConnected ? (
                    <div className="space-y-3">
                      <div className="text-sm">
                        <p className="text-gray-600">الحساب:</p>
                        <p className="font-medium text-gray-900">
                          {isConnected.pageName || isConnected.pageId || 'حساب مرتبط'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          setSelectedPlatform(platform.id);
                          setFormData({
                            pageId: isConnected.pageId || '',
                            pageName: isConnected.pageName || '',
                            accessToken: isConnected.accessToken,
                            refreshToken: isConnected.refreshToken || '',
                            scope: isConnected.scope || '',
                          });
                          setIsDialogOpen(true);
                        }}
                      >
                        <RefreshCw className="w-3 h-3 mr-1" />
                        تحديث
                      </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteToken(isConnected.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => {
                        setSelectedPlatform(platform.id);
                        setFormData({ pageId: '', pageName: '', accessToken: '', refreshToken: '', scope: '' });
                        setIsDialogOpen(true);
                      }}
                    >
                      الربط الآن
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Connected Accounts List */}
        {socialMediaTokens.data && socialMediaTokens.data.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>الحسابات المتصلة</CardTitle>
              <CardDescription>
                قائمة بجميع الحسابات المتصلة
              </CardDescription>
            </CardHeader>
            <CardContent>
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
                          {token.pageName || token.pageId || 'حساب مرتبط'}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedPlatform(token.platform);
                          setFormData({
                            pageId: token.pageId || '',
                            pageName: token.pageName || '',
                            accessToken: token.accessToken,
                            refreshToken: token.refreshToken || '',
                            scope: token.scope || '',
                          });
                          setIsDialogOpen(true);
                        }}
                      >
                        تحديث
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteToken(token.id)}
                      >
                        حذف
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Token Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedPlatform ? `ربط ${PLATFORMS.find(p => p.id === selectedPlatform)?.name}` : 'ربط حساب'}
            </DialogTitle>
            <DialogDescription>
              أدخل بيانات التوكن الخاصة بحسابك
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">معرف الصفحة (اختياري)</label>
              <Input
                placeholder="Page ID"
                value={formData.pageId}
                onChange={(e) => setFormData({ ...formData, pageId: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">اسم الصفحة (اختياري)</label>
              <Input
                placeholder="Page Name"
                value={formData.pageName}
                onChange={(e) => setFormData({ ...formData, pageName: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Access Token <span className="text-red-600">*</span>
              </label>
              <Input
                type="password"
                placeholder="أدخل التوكن"
                value={formData.accessToken}
                onChange={(e) => setFormData({ ...formData, accessToken: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Refresh Token (اختياري)</label>
              <Input
                type="password"
                placeholder="Refresh Token"
                value={formData.refreshToken}
                onChange={(e) => setFormData({ ...formData, refreshToken: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Scope (اختياري)</label>
              <Input
                placeholder="e.g., pages_manage_metadata"
                value={formData.scope}
                onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                className="mt-1"
              />
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                إلغاء
              </Button>
              <Button
                onClick={handleSaveToken}
                disabled={saveTokenMutation.isPending}
              >
                {saveTokenMutation.isPending ? 'جاري الحفظ...' : 'حفظ'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
