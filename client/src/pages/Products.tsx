import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Menu, Plus, Upload, Wand2, CheckCircle, AlertCircle, X } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  status: 'active' | 'draft';
}

export default function Products() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    model: '',
    price: '',
    quantity: '1',
    description: '',
    link: '',
    stockStatus: 'in-stock',
  });

  const handleAddProduct = () => {
    if (formData.name && formData.category && formData.price) {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity) || 1,
        status: 'active',
      };
      setProducts([...products, newProduct]);
      setFormData({
        name: '',
        category: '',
        model: '',
        price: '',
        quantity: '1',
        description: '',
        link: '',
        stockStatus: 'in-stock',
      });
      setShowAddModal(false);
    }
  };

  const activeProducts = products.filter(p => p.status === 'active').length;
  const draftProducts = products.filter(p => p.status === 'draft').length;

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
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">إدارة المنتجات</h1>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          {/* Title & Description */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">إدارة المنتجات</h2>
            <p className="text-gray-600 dark:text-gray-400">قائمة بجميع المنتجات المضافة بالمتجر</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {/* Active Products */}
            <Card className="backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border-white/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">منتجات نشطة</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{activeProducts}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>

            {/* Draft Products */}
            <Card className="backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border-white/20 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">مسودات</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{draftProducts}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-teal-500/20 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </Card>
          </div>

          {/* Action Buttons */}
          <Card className="backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border-white/20 p-6 mb-8">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => setShowAddModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  إضافة منتج يدوي
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  استيراد من ملف (CSV/Excel)
                </Button>
              </div>
              <Button
                variant="outline"
                className="bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2 w-full"
              >
                <Wand2 className="w-4 h-4" />
                AI Auto Fill - Shopify/Woocommerce
              </Button>
            </div>
          </Card>

          {/* Products Table */}
          <Card className="backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border-white/20 overflow-hidden">
            {products.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-600">
                    <tr>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">المنتج</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">السعر</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الكمية</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الفئة</th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                    {products.map(product => (
                      <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-medium">{product.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{product.price} دج</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{product.quantity}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{product.category}</td>
                        <td className="px-6 py-4 text-sm">
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                            تعديل
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">لا توجد منتجات</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">ابدأ بإضافة منتج جديد لعرضه هنا</p>
                <Button
                  onClick={() => setShowAddModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  إضافة منتج الآن
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Add Product Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-md bg-white dark:bg-gray-800 border-0 rounded-xl shadow-2xl">
          <DialogHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-purple-600" />
              <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white">إضافة منتجات ذكية</DialogTitle>
            </div>
            <button
              onClick={() => setShowAddModal(false)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Product Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">اسم المنتج</label>
              <Input
                placeholder="مثال: iPhone 15 Pro"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>

            {/* Category & Model */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">الفئة</label>
                <Input
                  placeholder="مثال: Apple"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">الموديل</label>
                <Input
                  placeholder="مثال: Pro Max"
                  value={formData.model}
                  onChange={(e) => setFormData({...formData, model: e.target.value})}
                  className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>
            </div>

            {/* Price & Quantity */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">السعر</label>
                <Input
                  type="number"
                  placeholder="مثال: 1500"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">الكمية</label>
                <Input
                  type="number"
                  placeholder="1"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">الوصف</label>
              <Textarea
                placeholder="وصف تفصيلي للمنتج"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 min-h-[100px]"
              />
            </div>

            {/* Product Link */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">رابط المنتج</label>
              <Input
                type="url"
                placeholder="https://..."
                value={formData.link}
                onChange={(e) => setFormData({...formData, link: e.target.value})}
                className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>

            {/* Stock Status */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">حالة المخزون</label>
              <Select value={formData.stockStatus} onValueChange={(value) => setFormData({...formData, stockStatus: value})}>
                <SelectTrigger className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="in-stock">متوفر في المخزون</SelectItem>
                  <SelectItem value="out-of-stock">غير متوفر</SelectItem>
                  <SelectItem value="pre-order">طلب مسبق</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Add Button */}
          <Button
            onClick={handleAddProduct}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            إضافة المنتج
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
