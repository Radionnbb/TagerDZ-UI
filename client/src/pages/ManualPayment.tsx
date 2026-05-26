import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowRight, Copy, Check, MessageCircle, Smartphone, Landmark } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import { Menu } from 'lucide-react';

export default function ManualPayment() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('مرحباً، أنا أرسل إثبات التحويل البنكي');
    window.open(`https://wa.me/213774284291?text=${message}`, '_blank');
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
              <button
                onClick={() => setLocation('/checkout')}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                <ArrowRight className="w-5 h-5" />
                <span>العودة إلى الخطط</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-4xl mx-auto">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">الدفع باستخدام التحويل البنكي</h1>
            <p className="text-gray-600 dark:text-gray-400">خطة Starter - 3,500.00 دج</p>
          </div>

          {/* Main Payment Info Card */}
          <Card className="backdrop-blur-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800 p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                <Landmark className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">الدفع باستخدام التحويل البنكي</h2>
                <p className="text-gray-600 dark:text-gray-400">تحويل آمن وموثوق عبر البنك</p>
              </div>
            </div>

            {/* Step 1: Bank Details */}
            <div className="mb-8 pb-8 border-b border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">1</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">تحويل المبلغ إلى الحساب البنكي</h3>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600 dark:text-gray-400 block mb-2">رقم الحساب</label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-gray-100 dark:bg-gray-700 p-3 rounded-lg font-mono text-sm text-gray-900 dark:text-white break-all">
                      33000153 cle 06 intitule FAHIM
                    </code>
                    <button
                      onClick={() => handleCopy('33000153 cle 06 intitule FAHIM', 'account')}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                    >
                      {copied === 'account' ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600 dark:text-gray-400 block mb-2">رقم RIB</label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-gray-100 dark:bg-gray-700 p-3 rounded-lg font-mono text-sm text-gray-900 dark:text-white break-all">
                      00799999900425831271
                    </code>
                    <button
                      onClick={() => handleCopy('00799999900425831271', 'rib')}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                    >
                      {copied === 'rib' ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-900 dark:text-blue-200">
                    <strong>ملاحظة:</strong> تأكد من نسخ البيانات بشكل صحيح قبل إجراء التحويل البنكي
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2: Send Proof */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">2</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">إرسال إثبات التحويل عبر WhatsApp</h3>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  بعد إجراء التحويل البنكي، يرجى إرسال صورة إثبات التحويل عبر WhatsApp:
                </p>

                <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg mb-4">
                  <Smartphone className="w-5 h-5 text-green-600" />
                  <span className="font-mono text-lg font-bold text-gray-900 dark:text-white">+213 774 284 291</span>
                </div>

                <Button
                  onClick={handleWhatsApp}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>إرسال الرسالة عبر WhatsApp</span>
                </Button>

                <div className="mt-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <p className="text-sm text-yellow-900 dark:text-yellow-200">
                    <strong>⚠️ تنبيه:</strong> يرجى التأكد من إرسال إثبات التحويل خلال 24 ساعة من التحويل البنكي
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* FAQ */}
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">الأسئلة الشائعة</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">كم وقت يستغرق تفعيل الاشتراك؟</h4>
                <p className="text-gray-600 dark:text-gray-400">يتم تفعيل الاشتراك خلال 24 ساعة من تأكيد استلام إثبات التحويل</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">هل هناك رسوم إضافية؟</h4>
                <p className="text-gray-600 dark:text-gray-400">لا توجد رسوم إضافية، المبلغ المذكور هو السعر النهائي</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">هل يمكن الحصول على فاتورة؟</h4>
                <p className="text-gray-600 dark:text-gray-400">نعم، ستتلقى فاتورة عند تأكيد الدفع عبر البريد الإلكتروني</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
