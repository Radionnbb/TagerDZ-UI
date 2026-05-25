import { useState } from 'react';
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
