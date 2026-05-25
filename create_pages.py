import os

pages = {
    'Orders.tsx': '''import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Menu, X, Search, Filter, Download } from 'lucide-react';
import { useLocation } from 'wouter';
import Sidebar from '@/components/Sidebar';

const orders = [
  { id: '#ORD001', customer: 'أحمد محمد', amount: '$450', status: 'مكتمل', date: '2024-05-25', items: 3 },
  { id: '#ORD002', customer: 'فاطمة علي', amount: '$320', status: 'قيد الشحن', date: '2024-05-24', items: 2 },
  { id: '#ORD003', customer: 'محمود حسن', amount: '$580', status: 'قيد المعالجة', date: '2024-05-23', items: 5 },
  { id: '#ORD004', customer: 'نور أحمد', amount: '$290', status: 'مكتمل', date: '2024-05-22', items: 1 },
  { id: '#ORD005', customer: 'سارة محمد', amount: '$750', status: 'قيد الشحن', date: '2024-05-21', items: 4 },
];

export default function Orders() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.includes(searchTerm) || order.id.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مكتمل': return 'bg-green-100 text-green-700';
      case 'قيد الشحن': return 'bg-blue-100 text-blue-700';
      case 'قيد المعالجة': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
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
            <h1 className="text-2xl font-bold text-gray-900">الطلبات</h1>
          </div>
          <Button className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
            طلب جديد
          </Button>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="ابحث عن طلب أو عميل..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10 h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 px-4 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">جميع الحالات</option>
                  <option value="مكتمل">مكتمل</option>
                  <option value="قيد الشحن">قيد الشحن</option>
                  <option value="قيد المعالجة">قيد المعالجة</option>
                </select>
              </div>
            </Card>

            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-right py-4 px-4 font-semibold text-gray-700">رقم الطلب</th>
                      <th className="text-right py-4 px-4 font-semibold text-gray-700">العميل</th>
                      <th className="text-right py-4 px-4 font-semibold text-gray-700">عدد العناصر</th>
                      <th className="text-right py-4 px-4 font-semibold text-gray-700">المبلغ</th>
                      <th className="text-right py-4 px-4 font-semibold text-gray-700">الحالة</th>
                      <th className="text-right py-4 px-4 font-semibold text-gray-700">التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 text-gray-900 font-semibold">{order.id}</td>
                        <td className="py-4 px-4 text-gray-600">{order.customer}</td>
                        <td className="py-4 px-4 text-gray-600">{order.items}</td>
                        <td className="py-4 px-4 text-gray-900 font-semibold">{order.amount}</td>
                        <td className="py-4 px-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
''',

    'Products.tsx': '''import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Menu, X, Plus, Search, Edit, Trash2 } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

const products = [
  { id: 1, name: 'هاتف ذكي', category: 'إلكترونيات', price: '$299', stock: 45, image: '📱' },
  { id: 2, name: 'سماعات لاسلكية', category: 'إلكترونيات', price: '$89', stock: 120, image: '🎧' },
  { id: 3, name: 'حقيبة يد', category: 'ملابس', price: '$45', stock: 30, image: '👜' },
  { id: 4, name: 'ساعة ذكية', category: 'إلكترونيات', price: '$199', stock: 15, image: '⌚' },
];

export default function Products() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => p.name.includes(searchTerm));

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
            <h1 className="text-2xl font-bold text-gray-900">المنتجات</h1>
          </div>
          <Button className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
            <Plus className="w-5 h-5" />
            منتج جديد
          </Button>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="ابحث عن منتج..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pr-10 h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredProducts.map(product => (
                  <div key={product.id} className="bg-gradient-to-br from-white to-gray-50 rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-all">
                    <div className="text-4xl mb-3 text-center">{product.image}</div>
                    <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-lg font-bold text-blue-600">{product.price}</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">المخزون: {product.stock}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 h-8 bg-blue-100 text-blue-600 font-semibold rounded-lg hover:bg-blue-200 transition-all flex items-center justify-center gap-1">
                        <Edit className="w-4 h-4" />
                        تعديل
                      </Button>
                      <Button className="flex-1 h-8 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition-all flex items-center justify-center gap-1">
                        <Trash2 className="w-4 h-4" />
                        حذف
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
''',

    'Conversations.tsx': '''import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Menu, X, Send, Search } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

const conversations = [
  { id: 1, name: 'أحمد محمد', lastMessage: 'هل المنتج متوفر؟', time: '2 دقيقة', unread: 2 },
  { id: 2, name: 'فاطمة علي', lastMessage: 'شكراً على الشحنة السريعة', time: '1 ساعة', unread: 0 },
  { id: 3, name: 'محمود حسن', lastMessage: 'ما هي طرق الدفع المتاحة؟', time: '3 ساعات', unread: 1 },
];

const messages = [
  { id: 1, sender: 'أحمد محمد', text: 'السلام عليكم، هل المنتج متوفر؟', time: '14:30', isMe: false },
  { id: 2, sender: 'أنت', text: 'وعليكم السلام، نعم المنتج متوفر', time: '14:32', isMe: true },
  { id: 3, sender: 'أحمد محمد', text: 'ممتاز، كم سعر الشحن؟', time: '14:33', isMe: false },
];

export default function Conversations() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messageText, setMessageText] = useState('');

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
            <h1 className="text-2xl font-bold text-gray-900">المحادثات</h1>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-full md:w-80 border-l border-gray-200 bg-white/50 overflow-y-auto">
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث عن محادثة..."
                  className="w-full pr-10 h-10 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                {conversations.map(conv => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv.id)}
                    className={`w-full text-right p-3 rounded-lg transition-all ${selectedConversation === conv.id ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white' : 'hover:bg-gray-100'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-sm">{conv.name}</h3>
                        <p className={`text-xs truncate ${selectedConversation === conv.id ? 'text-white/80' : 'text-gray-600'}`}>
                          {conv.lastMessage}
                        </p>
                      </div>
                      <div className="text-xs ml-2">
                        {conv.unread > 0 && (
                          <span className="inline-block bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className={`text-xs mt-1 ${selectedConversation === conv.id ? 'text-white/70' : 'text-gray-500'}`}>
                      {conv.time}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-1 flex-col">
            <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                {conversations.find(c => c.id === selectedConversation)?.name}
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-lg ${msg.isMe ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white' : 'bg-gray-200 text-gray-900'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.isMe ? 'text-white/70' : 'text-gray-600'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/80 backdrop-blur-xl border-t border-gray-200 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="اكتب رسالتك..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 h-10 px-4 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none"
                />
                <Button className="h-10 px-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
''',

    'Profile.tsx': '''import { useState } from 'react';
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
''',

    'Payment.tsx': '''import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Menu, X, Plus, CreditCard, Trash2 } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

const paymentMethods = [
  { id: 1, type: 'بطاقة ائتمان', number: '**** **** **** 1234', expiry: '12/25', isDefault: true },
  { id: 2, type: 'محفظة رقمية', number: 'ahmed@example.com', expiry: 'نشط', isDefault: false },
];

const transactions = [
  { id: 1, description: 'بيع منتجات', amount: '+$450', date: '2024-05-25', status: 'مكتمل' },
  { id: 2, description: 'عمولة النظام', amount: '-$45', date: '2024-05-24', status: 'مكتمل' },
  { id: 3, description: 'سحب أرباح', amount: '-$1000', date: '2024-05-23', status: 'قيد المعالجة' },
];

export default function Payment() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [balance] = useState('$2,450.50');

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
            <h1 className="text-2xl font-bold text-gray-900">الدفع والفواتير</h1>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <Card className="backdrop-blur-xl bg-gradient-to-r from-blue-600 to-teal-500 border border-white/20 shadow-lg p-8 text-white">
              <p className="text-white/80 mb-2">رصيدك الحالي</p>
              <h2 className="text-4xl font-bold mb-6">{balance}</h2>
              <div className="flex gap-4">
                <Button className="bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-all px-6 py-2">
                  سحب أرباح
                </Button>
                <Button className="bg-white/20 text-white font-bold rounded-lg hover:bg-white/30 transition-all px-6 py-2 border border-white/40">
                  إضافة رصيد
                </Button>
              </div>
            </Card>

            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">طرق الدفع</h3>
                <Button className="bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2 px-4 py-2">
                  <Plus className="w-4 h-4" />
                  إضافة طريقة
                </Button>
              </div>

              <div className="space-y-3">
                {paymentMethods.map(method => (
                  <div key={method.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{method.type}</p>
                        <p className="text-sm text-gray-600">{method.number}</p>
                        <p className="text-xs text-gray-500">ينتهي في: {method.expiry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {method.isDefault && (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          افتراضي
                        </span>
                      )}
                      <button className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">آخر المعاملات</h3>
              <div className="space-y-3">
                {transactions.map(tx => (
                  <div key={tx.id} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                    <div>
                      <p className="font-semibold text-gray-900">{tx.description}</p>
                      <p className="text-sm text-gray-500">{tx.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-lg font-bold ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.amount}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tx.status === 'مكتمل' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
''',

    'DeliverySetup.tsx': '''import { useState } from 'react';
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
''',

    'LinkAccount.tsx': '''import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Menu, X, Plus, Unlink } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

const linkedAccounts = [
  { id: 1, platform: 'Facebook', username: 'ahmed_store', connected: true },
  { id: 2, platform: 'Instagram', username: 'ahmed_shop', connected: true },
  { id: 3, platform: 'TikTok', username: '', connected: false },
  { id: 4, platform: 'Twitter', username: '', connected: false },
];

export default function LinkAccount() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
            <h1 className="text-2xl font-bold text-gray-900">ربط الحسابات</h1>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-2xl">
            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-8">
              <p className="text-gray-600 mb-6">ربط حساباتك على وسائل التواصل الاجتماعي لتسهيل إدارة متجرك</p>

              <div className="space-y-4">
                {linkedAccounts.map(account => (
                  <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{account.platform}</h3>
                      {account.connected ? (
                        <p className="text-sm text-gray-600">متصل: {account.username}</p>
                      ) : (
                        <p className="text-sm text-gray-500">غير متصل</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {account.connected ? (
                        <Button className="bg-red-100 text-red-600 font-bold rounded-lg hover:bg-red-200 transition-all flex items-center gap-2 px-4 py-2">
                          <Unlink className="w-4 h-4" />
                          قطع الاتصال
                        </Button>
                      ) : (
                        <Button className="bg-blue-100 text-blue-600 font-bold rounded-lg hover:bg-blue-200 transition-all flex items-center gap-2 px-4 py-2">
                          <Plus className="w-4 h-4" />
                          ربط
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
''',
}

for filename, code in pages.items():
    with open(f'client/src/pages/{filename}', 'w', encoding='utf-8') as f:
        f.write(code)
    print(f"✓ {filename} created")

print("\n✅ All pages created successfully!")
