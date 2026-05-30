import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  const { user, loading, error, isAuthenticated, logout } = useAuth();

  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-3xl">TZ</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            منصة التجارة الإلكترونية الذكية
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            ابدأ مشروعك التجاري الآن مع أفضل منصة للتجارة الإلكترونية في الوطن العربي
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => setLocation('/auth')}
              className="h-12 px-8 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              ابدأ الآن
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              className="h-12 px-8 bg-white text-blue-600 font-bold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-all"
            >
              اعرف المزيد
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { icon: Zap, title: 'سريع وفعال', desc: 'إدارة متجرك بسهولة وسرعة' },
            { icon: Shield, title: 'آمن وموثوق', desc: 'حماية كاملة لبيانات متجرك' },
            { icon: TrendingUp, title: 'نمو مستمر', desc: 'أدوات متقدمة لزيادة مبيعاتك' },
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="bg-white/80 backdrop-blur-xl rounded-lg border border-white/20 p-8 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
