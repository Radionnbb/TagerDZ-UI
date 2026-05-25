import { useState } from 'react';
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
