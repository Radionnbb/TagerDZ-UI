import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ArrowLeft, Building2, CreditCard } from 'lucide-react';

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'bank',
    name: 'الدفع البنكي',
    description: 'التحويل البنكي عبر مقدم الخدمة',
    icon: <Building2 className="w-12 h-12" />,
    details: ['CCP / BaridiMob', 'التحويل المباشر عبر البنك'],
  },
  {
    id: 'satim',
    name: 'الدفع الإلكتروني (SATIM)',
    description: 'الدفع الآمن عبر بطاقات الائتمان',
    icon: <CreditCard className="w-12 h-12" />,
    details: ['CIB', 'بطاقات الائتمان والخصم'],
  },
];

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const handlePayment = (methodId: string) => {
    setSelectedMethod(methodId);
    // Here you would integrate with actual payment gateway
    alert(`تم اختيار طريقة الدفع: ${methodId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => setLocation('/subscriptions')}
            className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            العودة إلى الخطط
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">اختر طريقة الدفع</h1>
          <p className="text-gray-600">Starter - 3,500.00 دج</p>
        </div>

        <div className="space-y-4">
          {paymentMethods.map((method) => (
            <Card
              key={method.id}
              className="backdrop-blur-xl bg-white/80 border-2 border-white/20 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer p-6"
              onClick={() => handlePayment(method.id)}
            >
              <div className="flex items-start gap-6">
                <div className="text-blue-600 flex-shrink-0">
                  {method.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{method.name}</h3>
                  <p className="text-gray-600 mb-3">{method.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {method.details.map((detail, idx) => (
                      <span
                        key={idx}
                        className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                  selectedMethod === method.id
                    ? 'border-blue-600 bg-blue-600'
                    : 'border-gray-300'
                }`}>
                  {selectedMethod === method.id && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {selectedMethod && (
          <div className="mt-8 flex gap-4">
            <Button
              onClick={() => setLocation('/subscriptions')}
              className="flex-1 h-12 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-all"
            >
              إلغاء
            </Button>
            <Button
              className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
            >
              متابعة الدفع
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
