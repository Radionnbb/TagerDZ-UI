import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Menu, X, Save } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function Profile() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [formData, setFormData] = useState({
    fullName: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+213 5XX XXX XXX',
    city: 'الجزائر',
    bio: 'مالك متجر متخصص في الإلكترونيات',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(formData));
    alert('تم حفظ البيانات بنجاح');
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
            <h1 className="text-2xl font-bold text-gray-900">الملف الشخصي</h1>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-2xl">
            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                  أ
                </div>
                <Button className="bg-blue-100 text-blue-600 font-bold rounded-lg hover:bg-blue-200 transition-all">
                  تغيير الصورة
                </Button>
              </div>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="fullName" className="text-gray-700 font-semibold mb-2 block">
                    الاسم الكامل
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-gray-700 font-semibold mb-2 block">
                    البريد الإلكتروني
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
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

                <div>
                  <Label htmlFor="city" className="text-gray-700 font-semibold mb-2 block">
                    المدينة
                  </Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                  />
                </div>

                <div>
                  <Label htmlFor="bio" className="text-gray-700 font-semibold mb-2 block">
                    السيرة الذاتية
                  </Label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <Button
                  onClick={handleSave}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  حفظ التغييرات
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
