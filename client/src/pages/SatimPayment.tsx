import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowRight, Menu, Home, ChevronLeft, Lock } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function SatimPayment() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedBank, setSelectedBank] = useState<string>('cib');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handlePayment = () => {
    if (!agreeTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }
    alert('جاري معالجة الدفع الآمن...');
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
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLocation('/checkout')}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <ArrowRight className="w-5 h-5" />
                  <span>العودة إلى الخطط</span>
                </button>
              </div>
            </div>
            <button
              onClick={() => setLocation('/')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <Home className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-4xl mx-auto">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">إتمام عملية الدفع</h1>
            <p className="text-gray-600 dark:text-gray-400">الدفع الآمن عبر منصة SATIM</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Payment Info Card */}
              <Card className="backdrop-blur-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-6">
                <h3 className="font-bold text-green-900 dark:text-green-200 mb-2">معلومات الدفع الآمنة</h3>
                <p className="text-sm text-green-800 dark:text-green-300">
                  الدفع آمن عبر منصة SATIM (Edahbia, CIB)
                </p>
              </Card>

              {/* Bank Selection */}
              <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">اختر طريقة الدفع المفضولة</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { id: 'cib', name: 'CIB', label: 'بطاقات CIB' },
                    { id: 'edahbia', name: 'Edahbia', label: 'Edahbia' },
                  ].map((bank) => (
                    <button
                      key={bank.id}
                      onClick={() => setSelectedBank(bank.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedBank === bank.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                      }`}
                    >
                      <div className="text-center">
                        <p className="font-bold text-gray-900 dark:text-white">{bank.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{bank.label}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Card Details */}
              <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">بيانات البطاقة</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      رقم البطاقة
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={cardData.cardNumber}
                      onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        تاريخ الانتهاء
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardData.expiry}
                        onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* reCAPTCHA */}
              <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
                <div className="flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-lg p-12">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🤖</div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">Google reCAPTCHA</p>
                  </div>
                </div>
              </Card>

              {/* Terms */}
              <Card className="backdrop-blur-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1"
                  />
                  <span className="text-sm text-yellow-900 dark:text-yellow-200">
                    أوافق على شروط الخدمة وسياسة الخصوصية
                  </span>
                </label>
              </Card>

              {/* Payment Button */}
              <Button
                onClick={handlePayment}
                disabled={!agreeTerms}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Lock className="w-5 h-5" />
                <span>الدفع الآمن - 3,500.00 دج</span>
              </Button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">ملخص الطلب</h3>

                {/* Plan Details */}
                <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">الخطة المختارة</p>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Starter</h4>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">السعر الأساسي (HT)</span>
                      <span className="text-gray-900 dark:text-white font-medium">2,941.00 دج</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">الضريبة (TVA 19%)</span>
                      <span className="text-gray-900 dark:text-white font-medium">559.00 دج</span>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-900 dark:text-blue-200 mb-1">المبلغ الإجمالي المستحق</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">3,500.00 دج</p>
                    <p className="text-xs text-blue-800 dark:text-blue-300 mt-1">دينار جزائري</p>
                  </div>
                </div>

                {/* Processing Fee */}
                <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                    <p className="text-sm text-yellow-900 dark:text-yellow-200 mb-1">رسوم معالجة</p>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">1,000 دج</p>
                    <p className="text-xs text-yellow-800 dark:text-yellow-300 mt-1">رسوم اختيارية</p>
                  </div>
                </div>

                {/* Security Info */}
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Lock className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-semibold text-green-900 dark:text-green-200 mb-1">
                        جميع البيانات محمية بتشفير SSL
                      </p>
                      <p className="text-xs text-green-800 dark:text-green-300">
                        معايير أمان دولية مضمونة
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
