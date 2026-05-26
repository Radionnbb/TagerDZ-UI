import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Menu, LogOut, TrendingUp, Users, ShoppingCart, DollarSign, MessageSquare, Instagram, MessageCircle, Smartphone, Plus, BarChart3, Clock } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const chartData = [
  { time: '00:00', orders: 0, revenue: 0 },
  { time: '06:00', orders: 2, revenue: 5000 },
  { time: '12:00', orders: 5, revenue: 15000 },
  { time: '18:00', orders: 3, revenue: 10000 },
];

const channelData = [
  { name: 'Instagram', followers: 0, percentage: '0%' },
  { name: 'Messenger', followers: 0, percentage: '0%' },
  { name: 'WhatsApp', followers: 0, percentage: '0%' },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">لوحة التحكم</h1>
            </div>
            <button
              onClick={() => setLocation('/')}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'إجمالي الطلبات', value: '20', icon: ShoppingCart, color: 'from-blue-600 to-blue-400' },
              { label: 'نسبة الأداء', value: '0%', icon: TrendingUp, color: 'from-purple-600 to-purple-400' },
              { label: 'المبيعات', value: '0 دج', icon: DollarSign, color: 'from-green-600 to-green-400' },
              { label: 'الرصيد', value: '0.00 دج', icon: Users, color: 'from-orange-600 to-orange-400' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Card key={idx} className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Linked Accounts */}
            <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6 lg:col-span-1">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">الحسابات المرتبطة</h3>
                <Button
                  onClick={() => setLocation('/link-account')}
                  className="bg-blue-600 text-white hover:bg-blue-700 p-2 rounded-lg"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">✓</div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">حساب واحد مرتبط</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">ربط حسابات جديدة</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Chart */}
            <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6 lg:col-span-2">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">الطلبات والإيرادات</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip />
                  <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Working Hours */}
            <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">ساعات الدوام</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">الفترة الأولى</span>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">00:00 - 01:00</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">فترة الراحة</span>
                  <span className="text-gray-600 dark:text-gray-400 text-sm">0 ساعة</span>
                </div>
              </div>
            </Card>

            {/* Channel Performance */}
            <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">الأداء حسب القناة</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
                  { name: 'Messenger', icon: MessageCircle, color: 'bg-blue-500' },
                  { name: 'WhatsApp', icon: Smartphone, color: 'bg-green-500' },
                ].map((channel, idx) => {
                  const Icon = channel.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className={`w-8 h-8 rounded-full ${channel.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{channel.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">0 متابع</p>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">0%</span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Orders Distribution */}
          <Card className="backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-white/20 p-6 mt-8">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">توزيع حالات الطلبات</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: 'قيد المعالجة', value: 0, color: 'bg-yellow-500' },
                { label: 'مؤكدة', value: 0, color: 'bg-green-500' },
                { label: 'ملغاة', value: 0, color: 'bg-red-500' },
                { label: 'مكتملة', value: 0, color: 'bg-blue-500' },
              ].map((status, idx) => (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
                  <div className={`w-12 h-12 rounded-full ${status.color} mx-auto mb-2 flex items-center justify-center text-white font-bold`}>
                    {status.value}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 font-medium text-sm">{status.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
