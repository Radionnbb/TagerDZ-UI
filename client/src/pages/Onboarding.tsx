import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ChevronRight, Store, MapPin, Phone } from 'lucide-react';

const steps = [
  { title: 'معلومات المتجر', icon: Store },
  { title: 'الموقع', icon: MapPin },
  { title: 'معلومات التواصل', icon: Phone },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    storeName: '',
    storeCategory: '',
    city: '',
    address: '',
    phone: '',
    description: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      localStorage.setItem('onboarding', JSON.stringify(formData));
      setLocation('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl backdrop-blur-xl bg-white/80 border border-white/20 shadow-2xl p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">إعداد متجرك</h1>
          <p className="text-gray-600">أكمل الخطوات التالية لتفعيل متجرك</p>
        </div>

        <div className="flex justify-between mb-8">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <div key={index} className="flex flex-col items-center flex-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                  index <= currentStep
                    ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  <StepIcon className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                {index < steps.length - 1 && (
                  <div className={`h-1 w-full mt-4 ${index < currentStep ? 'bg-gradient-to-r from-blue-600 to-teal-500' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-4 mb-8">
          {currentStep === 0 && (
            <>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">اسم المتجر</label>
                <Input
                  name="storeName"
                  value={formData.storeName}
                  onChange={handleInputChange}
                  placeholder="متجري الرائع"
                  className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">فئة المتجر</label>
                <select
                  name="storeCategory"
                  value={formData.storeCategory}
                  onChange={handleInputChange}
                  className="w-full h-10 px-4 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                >
                  <option value="">اختر الفئة</option>
                  <option value="electronics">إلكترونيات</option>
                  <option value="fashion">ملابس وأزياء</option>
                  <option value="home">المنزل والحديقة</option>
                  <option value="beauty">الجمال والعناية</option>
                </select>
              </div>
            </>
          )}

          {currentStep === 1 && (
            <>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">المدينة</label>
                <Input
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="الجزائر"
                  className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">العنوان</label>
                <Input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="شارع الاستقلال"
                  className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                />
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">رقم الهاتف</label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+213 5XX XXX XXX"
                  className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">وصف المتجر</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="اخبر عن متجرك..."
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        <div className="flex gap-4">
          <Button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex-1 h-10 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-all disabled:opacity-50"
          >
            السابق
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 h-10 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {currentStep === steps.length - 1 ? 'إنهاء' : 'التالي'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
