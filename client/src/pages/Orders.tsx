import { useState } from 'react';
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
