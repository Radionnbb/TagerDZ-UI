import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Menu, Bell, Zap, Star, CheckCircle, AlertCircle, Gift, Clock } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

interface InboxItem {
  id: string;
  type: 'update' | 'feature' | 'notification' | 'promotion';
  title: string;
  description: string;
  date: string;
  isNew: boolean;
  isRead: boolean;
  icon: React.ReactNode;
  color: string;
}

export default function Inbox() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'update' | 'feature' | 'notification' | 'promotion'>('all');
  const [items, setItems] = useState<InboxItem[]>([
    {
      id: '1',
      type: 'feature',
      title: 'ميزة جديدة: تقارير متقدمة',
      description: 'تم إضافة تقارير متقدمة تتيح لك تحليل مبيعاتك بشكل أعمق مع رسوم بيانية تفاعلية.',
      date: '2026-05-26',
      isNew: true,
      isRead: false,
      icon: <Zap className="w-6 h-6" />,
      color: 'from-yellow-500 to-orange-600',
    },
    {
      id: '2',
      type: 'update',
      title: 'تحديث النظام v2.5.0',
      description: 'تم تحسين الأداء وإصلاح عدة مشاكل. التحديث متاح الآن للتنزيل.',
      date: '2026-05-25',
      isNew: true,
      isRead: false,
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-600',
    },
    {
      id: '3',
      type: 'promotion',
      title: 'عرض خاص: خصم 20% على الخطط السنوية',
      description: 'احصل على خصم 20% عند الاشتراك في خطة سنوية. العرض محدود الوقت!',
      date: '2026-05-24',
      isNew: true,
      isRead: false,
      icon: <Gift className="w-6 h-6" />,
      color: 'from-pink-500 to-rose-600',
    },
    {
      id: '4',
      type: 'notification',
      title: 'تنبيه أمني: تحديث كلمة المرور',
      description: 'لأسباب أمنية، ننصحك بتحديث كلمة المرور الخاصة بك في أقرب وقت.',
      date: '2026-05-23',
      isNew: false,
      isRead: true,
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'from-red-500 to-pink-600',
    },
    {
      id: '5',
      type: 'feature',
      title: 'ميزة جديدة: جدولة الطلبات',
      description: 'يمكنك الآن جدولة الطلبات للإرسال في وقت محدد مسبقاً.',
      date: '2026-05-22',
      isNew: false,
      isRead: true,
      icon: <Clock className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: '6',
      type: 'update',
      title: 'تحديث واجهة المستخدم',
      description: 'تم تحديث واجهة المستخدم بتصميم جديد وأكثر سهولة في الاستخدام.',
      date: '2026-05-21',
      isNew: false,
      isRead: true,
      icon: <Star className="w-6 h-6" />,
      color: 'from-purple-500 to-indigo-600',
    },
  ]);

  const filteredItems = filterType === 'all' 
    ? items 
    : items.filter(item => item.type === filterType);

  const handleMarkAsRead = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isRead: true } : item
    ));
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      update: 'تحديث',
      feature: 'ميزة جديدة',
      notification: 'إشعار',
      promotion: 'عرض ترويجي',
    };
    return labels[type] || type;
  };

  const unreadCount = items.filter(item => !item.isRead).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">صندوق الوارد</h1>
                  {unreadCount > 0 && (
                    <p className="text-sm text-blue-600 dark:text-blue-400">{unreadCount} رسائل جديدة</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          {/* Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">التحديثات والميزات الجديدة</h2>
            <p className="text-gray-600 dark:text-gray-400">ابق على اطلاع بأحدث التحديثات والميزات الجديدة والعروض الخاصة</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {[
              { value: 'all' as const, label: 'الكل' },
              { value: 'feature' as const, label: 'ميزات جديدة' },
              { value: 'update' as const, label: 'تحديثات' },
              { value: 'notification' as const, label: 'إشعارات' },
              { value: 'promotion' as const, label: 'عروض' },
            ].map(tab => (
              <button
                key={tab.value}
                onClick={() => setFilterType(tab.value)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  filterType === tab.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Items List */}
          <div className="space-y-4">
            {filteredItems.map(item => (
              <Card
                key={item.id}
                className={`backdrop-blur-xl border-2 p-6 cursor-pointer transition-all hover:shadow-lg ${
                  item.isRead
                    ? 'bg-white/50 dark:bg-gray-800/50 border-white/20'
                    : 'bg-white/80 dark:bg-gray-800/80 border-blue-200 dark:border-blue-800'
                }`}
                onClick={() => handleMarkAsRead(item.id)}
              >
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 text-white`}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`text-lg font-bold ${
                            item.isRead
                              ? 'text-gray-700 dark:text-gray-400'
                              : 'text-gray-900 dark:text-white'
                          }`}>
                            {item.title}
                          </h3>
                          {item.isNew && (
                            <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                              جديد
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
                          {getTypeLabel(item.type)}
                        </p>
                      </div>
                      {!item.isRead && (
                        <div className="w-3 h-3 rounded-full bg-blue-600 flex-shrink-0 mt-2"></div>
                      )}
                    </div>

                    <p className={`text-sm mb-3 ${
                      item.isRead
                        ? 'text-gray-600 dark:text-gray-500'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-500">
                        {new Date(item.date).toLocaleDateString('ar-SA')}
                      </span>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1 rounded-lg">
                        اقرأ المزيد
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">لا توجد رسائل</h3>
              <p className="text-gray-600 dark:text-gray-400">لم تتلق أي رسائل من هذا النوع حتى الآن</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
