import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Menu, X, Save, Truck } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function DeliverySetup() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [formData, setFormData] = useState({
    address: 'شارع الاستقلال، الجزائر',
    postalCode: '16000',
    phone: '+213 5XX XXX XXX',
    shippingCost: '$10',
    deliveryDays: '3-5',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('deliverySetup', JSON.stringify(formData));
    alert('تم حفظ إعدادات التوصيل بنجاح');
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h1 className="text-2xl font-bold text-gray-900">إعدادات التوصيل</h1>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-2xl">
            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">معلومات التوصيل</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="address" className="text-gray-700 font-semibold mb-2 block">
                    عنوان التوصيل
                  </Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="postalCode" className="text-gray-700 font-semibold mb-2 block">
                      الرمز البريدي
                    </Label>
                    <Input
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-gray-700 font-semibold mb-2 block">
                      رقم الهاتف
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="shippingCost" className="text-gray-700 font-semibold mb-2 block">
                      تكلفة الشحن
                    </Label>
                    <Input
                      id="shippingCost"
                      name="shippingCost"
                      value={formData.shippingCost}
                      onChange={handleInputChange}
                      className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="deliveryDays" className="text-gray-700 font-semibold mb-2 block">
                      مدة التوصيل (أيام)
                    </Label>
                    <Input
                      id="deliveryDays"
                      name="deliveryDays"
                      value={formData.deliveryDays}
                      onChange={handleInputChange}
                      className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleSave}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  حفظ الإعدادات
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
