import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Check, ArrowLeft } from 'lucide-react';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const plans: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 3500,
    description: 'نظام واحد، إمكانيات غير محدودة',
    features: [
      'نقطة بيع واحدة',
      'صالح حتى نهاية الشهر',
      'شامل على جميع المنتجات',
      'دعم البريد الإلكتروني',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 14500,
    description: 'نظام واحد، إمكانيات غير محدودة',
    features: [
      'نقطة بيع واحدة',
      'صالح حتى نهاية الشهر',
      'شامل على جميع المنتجات',
      'دعم الهاتف والبريد',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: 8500,
    description: 'نظام واحد، إمكانيات غير محدودة',
    features: [
      'نقطة بيع واحدة',
      'صالح حتى نهاية الشهر',
      'شامل على جميع المنتجات',
      'دعم مخصص 24/7',
    ],
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 36000,
    description: 'نظام واحد، إمكانيات غير محدودة',
    features: [
      'نقطة بيع واحدة',
      'صالح حتى نهاية الشهر',
      'شامل على جميع المنتجات',
      'مدير حساب مخصص',
    ],
  },
];

export default function Subscriptions() {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    const plan = plans.find(p => p.id === planId);
    if (plan) {
      setLocation(`/checkout?plan=${planId}&price=${plan.price}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => setLocation('/dashboard')}
            className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            العودة إلى الخطط
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">الخطط والاشتراكات</h1>
          <p className="text-gray-600">اختر الخطة المناسبة لمتجرك</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative transition-all duration-300 ${
                plan.highlighted ? 'md:scale-105 md:z-10' : ''
              }`}
            >
              <Card
                className={`h-full flex flex-col p-6 backdrop-blur-xl border-2 transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-blue-600 to-teal-500 text-white border-blue-600 shadow-2xl'
                    : 'bg-white/80 border-white/20 hover:shadow-lg'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                    الأكثر شيوعاً
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{plan.price.toLocaleString('ar-DZ')}</span>
                    <span className={plan.highlighted ? 'text-blue-100' : 'text-gray-600'}>دج</span>
                  </div>
                  <p className={`text-xs mt-2 ${plan.highlighted ? 'text-blue-100' : 'text-gray-500'}`}>
                    شامل الضريبة والرسوم
                  </p>
                </div>

                <ul className="flex-1 space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 ${
                        plan.highlighted ? 'text-yellow-300' : 'text-green-500'
                      }`} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full h-10 font-bold rounded-lg transition-all ${
                    plan.highlighted
                      ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-500'
                      : 'bg-gradient-to-r from-blue-600 to-teal-500 text-white hover:shadow-lg'
                  }`}
                >
                  اختر هذه الخطة
                </Button>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
