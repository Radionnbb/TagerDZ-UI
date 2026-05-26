import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowRight, Building2, CreditCard, Menu } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  const handlePaymentSelect = (method: string) => {
    setSelectedPayment(method);
    if (method === 'manual') {
      setTimeout(() => setLocation('/manual-payment'), 300);
    } else if (method === 'satim') {
      setTimeout(() => setLocation('/satim-payment'), 300);
    }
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
                onClick={() => setLocation('/subscriptions')}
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">اختر طريقة الدفع</h1>
            <p className="text-gray-600 dark:text-gray-400">خطة Starter - 3,500.00 دج</p>
          </div>

          {/* Payment Methods */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Manual Payment */}
            <Card
              onClick={() => handlePaymentSelect('manual')}
              className={`backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-2 p-6 cursor-pointer transition-all duration-300 ${
                selectedPayment === 'manual'
                  ? 'border-green-500 bg-green-50/50 dark:bg-green-900/20'
                  : 'border-white/20 hover:border-green-300 dark:hover:border-green-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">الدفع البنكي</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">التحويل البنكي عبر CCP / BaridiMob</p>
                  <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                    <p>✓ آمن وموثوق</p>
                    <p>✓ تفعيل خلال 24 ساعة</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* SATIM Payment */}
            <Card
              onClick={() => handlePaymentSelect('satim')}
              className={`backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-2 p-6 cursor-pointer transition-all duration-300 ${
                selectedPayment === 'satim'
                  ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20'
                  : 'border-white/20 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">الدفع الإلكتروني</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">الدفع الإلكتروني (SATIM)</p>
                  <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                    <p>✓ فوري وسهل</p>
                    <p>✓ تفعيل فوري</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Info Card */}
          <Card className="backdrop-blur-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-6">
            <h3 className="font-bold text-blue-900 dark:text-blue-200 mb-2">ملاحظة مهمة</h3>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              بعد اختيار طريقة الدفع، ستتلقى تعليمات مفصلة حول كيفية إتمام عملية الدفع. تأكد من اتباع جميع الخطوات بعناية.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
