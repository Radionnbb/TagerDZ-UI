import { useState } from 'react';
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
