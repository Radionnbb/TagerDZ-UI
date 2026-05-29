import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Check, MessageCircle, Facebook, Instagram, Send } from 'lucide-react';

interface Platform {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  description: string;
}

export default function LinkAccount() {
  const [, setLocation] = useLocation();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);

  const platforms: Platform[] = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: <MessageCircle className="w-8 h-8" />,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950',
      description: 'ربط حسابك على WhatsApp'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: <Facebook className="w-8 h-8" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
      description: 'ربط صفحتك على Facebook'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: <Instagram className="w-8 h-8" />,
      color: 'text-pink-500',
      bgColor: 'bg-pink-50 dark:bg-pink-950',
      description: 'ربط حسابك على Instagram'
    },
    {
      id: 'telegram',
      name: 'Telegram',
      icon: <Send className="w-8 h-8" />,
      color: 'text-sky-500',
      bgColor: 'bg-sky-50 dark:bg-sky-950',
      description: 'ربط قناتك على Telegram'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.1 1.75 2.89 2.89 0 0 1 5.1-1.75V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 3.77 6.59v-4.07A4.84 4.84 0 0 1 23 7.86z"/></svg>,
      color: 'text-black dark:text-white',
      bgColor: 'bg-gray-100 dark:bg-gray-800',
      description: 'ربط حسابك على TikTok'
    }
  ];

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleConnect = async () => {
    if (selectedPlatforms.length === 0) {
      alert('يرجى اختيار منصة واحدة على الأقل');
      return;
    }

    setIsConnecting(true);
    // محاكاة عملية الربط
    setTimeout(() => {
      setIsConnecting(false);
      alert(`تم ربط المنصات: ${selectedPlatforms.join(', ')}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800 py-8">
      <div className="container max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setLocation('/dashboard')}
            className="flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 mb-6 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى لوحة التحكم</span>
          </button>
        </div>

        {/* Main Card */}
        <Card className="p-8 backdrop-blur-xl bg-white/90 dark:bg-slate-800/90 border-0 shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-teal-600 to-blue-600 text-white px-6 py-2 rounded-lg font-bold text-lg">
              FAHIM
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              اختر المنصات للربط النهائي
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              اختر المنصات التي تريد ربطها بحسابك في FAHIM
            </p>
          </div>

          {/* Divider */}
          <div className="h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent mb-8"></div>

          {/* Platforms Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {platforms.map(platform => (
              <button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`relative p-6 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  selectedPlatforms.includes(platform.id)
                    ? `${platform.bgColor} ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-800 ${platform.color}`
                    : `${platform.bgColor} hover:shadow-lg`
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className={platform.color}>
                    {platform.icon}
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {platform.name}
                  </span>
                  {selectedPlatforms.includes(platform.id) && (
                    <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Connect Button */}
          <Button
            onClick={handleConnect}
            disabled={isConnecting || selectedPlatforms.length === 0}
            className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 mb-4"
          >
            {isConnecting ? 'جاري الربط...' : 'المقارنة لجلب الحسابات'}
          </Button>

          {/* Footer Text */}
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            تحضير الإعداد حالياً
          </p>
        </Card>
      </div>
    </div>
  );
}
