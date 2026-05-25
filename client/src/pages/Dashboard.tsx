import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShoppingBag, TrendingUp, Users, DollarSign, Menu, X, LogOut } from 'lucide-react';
import { useLocation } from 'wouter';
import Sidebar from '@/components/Sidebar';

const chartData = [
  { name: 'يناير', sales: 4000, orders: 2400 },
  { name: 'فبراير', sales: 3000, orders: 1398 },
  { name: 'مارس', sales: 2000, orders: 9800 },
  { name: 'أبريل', sales: 2780, orders: 3908 },
  { name: 'مايو', sales: 1890, orders: 4800 },
  { name: 'يونيو', sales: 2390, orders: 3800 },
];

const stats = [
  { title: 'إجمالي المبيعات', value: '$12,450', icon: DollarSign, color: 'from-blue-600 to-blue-400' },
  { title: 'الطلبات', value: '248', icon: ShoppingBag, color: 'from-teal-600 to-teal-400' },
  { title: 'المتابعون', value: '1,234', icon: Users, color: 'from-purple-600 to-purple-400' },
  { title: 'معدل النمو', value: '+23%', icon: TrendingUp, color: 'from-green-600 to-green-400' },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('onboarding');
    setLocation('/auth');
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
            <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{user.name || 'المستخدم'}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
              title="تسجيل الخروج"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg hover:shadow-xl transition-shadow p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-gray-600 text-sm font-medium mb-2">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">المبيعات الشهرية</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="sales" stroke="#004e92" strokeWidth={2} dot={{ fill: '#004e92', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">الطلبات الشهرية</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                    <Bar dataKey="orders" fill="#00cba9" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            <Card className="backdrop-blur-xl bg-white/80 border border-white/20 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">آخر الطلبات</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">رقم الطلب</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">العميل</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">المبلغ</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">الحالة</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: '#ORD001', customer: 'أحمد محمد', amount: '$450', status: 'مكتمل', date: '2024-05-25' },
                      { id: '#ORD002', customer: 'فاطمة علي', amount: '$320', status: 'قيد الشحن', date: '2024-05-24' },
                      { id: '#ORD003', customer: 'محمود حسن', amount: '$580', status: 'قيد المعالجة', date: '2024-05-23' },
                    ].map((order, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4 text-gray-900 font-semibold">{order.id}</td>
                        <td className="py-3 px-4 text-gray-600">{order.customer}</td>
                        <td className="py-3 px-4 text-gray-900 font-semibold">{order.amount}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'مكتمل' ? 'bg-green-100 text-green-700' : order.status === 'قيد الشحن' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{order.date}</td>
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
