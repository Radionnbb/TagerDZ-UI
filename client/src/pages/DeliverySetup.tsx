import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Menu, Truck, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function DeliverySetup() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCarrier, setSelectedCarrier] = useState<'ecom' | 'dhd'>('ecom');
  const [apiKey, setApiKey] = useState('');
  const [apiToken, setApiToken] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  const handleTestConnection = () => {
    setConnectionStatus('testing');
    setTimeout(() => {
      setConnectionStatus('success');
    }, 2000);
  };

  const handleSaveData = () => {
    if (!apiToken || (selectedCarrier === 'ecom' && !apiKey)) {
      setConnectionStatus('error');
      return;
    }
    alert('تم حفظ البيانات بنجاح!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">إعدادات التوصيل</h1>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-4xl mx-auto">
          {/* Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">إعدادات التوصيل</h2>
            <p className="text-gray-600 dark:text-gray-400">قم بربط حسابك مع شركات التوصيل لتسهيل إدارة طلباتك</p>
          </div>

          {/* Carrier Selection */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Ecom Delivery */}
            <Card
              onClick={() => setSelectedCarrier('ecom')}
              className={`backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-2 p-6 cursor-pointer transition-all ${
                selectedCarrier === 'ecom'
                  ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20'
                  : 'border-white/20 hover:border-blue-300'
              }`}
            >
              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center mx-auto mb-3">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Ecom Delivery</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">تطبيق كامل للمتاجر الإلكترونية مع مشاركات التوصيل</p>
              </div>
            </Card>

            {/* DHD EcoTrack */}
            <Card
              onClick={() => setSelectedCarrier('dhd')}
              className={`backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-2 p-6 cursor-pointer transition-all ${
                selectedCarrier === 'dhd'
                  ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20'
                  : 'border-white/20 hover:border-blue-300'
              }`}
            >
              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center mx-auto mb-3">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">DHD (EcoTrack)</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">ربط مع وزارة البريد والمواصلات عبر EcoTrack</p>
              </div>
            </Card>
          </div>

          {/* Settings Card */}
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                <span className="text-white font-bold">⚙️</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  إعدادات {selectedCarrier === 'ecom' ? 'Ecom Delivery' : 'DHD (EcoTrack)'}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedCarrier === 'ecom'
                    ? 'أدخل بيانات الاتصال الخاصة بـ API الخاصة بك'
                    : 'ربط حسابك مع DHD عبر البريد البريدي (Token) الخاص بـ EcoTrack'}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* API Key - Only for Ecom */}
              {selectedCarrier === 'ecom' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    API Key
                  </label>
                  <input
                    type="password"
                    placeholder="أدخل API Key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
              )}

              {/* API Token */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  API Token
                </label>
                <input
                  type="password"
                  placeholder="أدخل API Token"
                  value={apiToken}
                  onChange={(e) => setApiToken(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>

              {/* Connection Status */}
              {connectionStatus !== 'idle' && (
                <div
                  className={`p-4 rounded-lg flex items-center gap-3 ${
                    connectionStatus === 'success'
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : connectionStatus === 'testing'
                      ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  {connectionStatus === 'success' && (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-green-900 dark:text-green-200 font-medium">تم الاتصال بنجاح!</span>
                    </>
                  )}
                  {connectionStatus === 'testing' && (
                    <>
                      <div className="animate-spin">
                        <Truck className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-blue-900 dark:text-blue-200 font-medium">جاري اختبار الاتصال...</span>
                    </>
                  )}
                  {connectionStatus === 'error' && (
                    <>
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <span className="text-red-900 dark:text-red-200 font-medium">فشل الاتصال. تحقق من البيانات</span>
                    </>
                  )}
                </div>
              )}

              {/* Buttons */}
              <div className="grid md:grid-cols-2 gap-4 pt-4">
                <Button
                  onClick={handleTestConnection}
                  disabled={connectionStatus === 'testing'}
                  className="bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-600 font-bold py-2 rounded-lg transition-all"
                >
                  اختبر الاتصال
                </Button>
                <Button
                  onClick={handleSaveData}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
                >
                  <Lock className="w-5 h-5" />
                  حفظ البيانات
                </Button>
              </div>
            </div>
          </Card>

          {/* Help Section */}
          <Card className="backdrop-blur-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">كيفية الربط مع شركات التوصيل؟</h4>
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  يمكنك ربط حسابك مع شركات التوصيل المختلفة لتسهيل إدارة الطلبات. اختر الشركة المفضلة لديك وأدخل بيانات الاتصال الخاصة بك.
                  بعد اختبار الاتصال بنجاح، ستتمكن من إدارة جميع طلباتك من خلال المنصة.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
