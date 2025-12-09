import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { KyrgyzPattern } from "./KyrgyzPattern";
import { ArrowRight, Download } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#F5E6D3]/30 via-white to-[#87CEEB]/20 pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <KyrgyzPattern className="w-full h-full text-[#40E0D0]" />
      </div>

      {/* Mountain Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1761872936108-ddbafb75180a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxreXJneXolMjBtb3VudGFpbnMlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY0NTgxNDU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Mountains"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#40E0D0]/10 rounded-full border border-[#40E0D0]/20">
              <div className="w-2 h-2 bg-[#40E0D0] rounded-full animate-pulse"></div>
              <span className="text-sm text-[#1a1a1a]">Современное решение для ваших мероприятий</span>
            </div>

            <h1 className="text-gray-900" style={{ fontSize: '56px', fontWeight: 700, lineHeight: 1.1 }}>
              Организуй свой <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">Той</span> легко
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Приложение, которое помогает создать, спланировать и полностью организовать любое мероприятие. 
              От свадьбы до корпоратива — всё под контролем.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] hover:opacity-90 text-white h-12 px-8">
                <Download className="w-5 h-5 mr-2" />
                Скачать приложение
              </Button>
              <Button variant="outline" className="border-2 border-[#40E0D0] text-[#40E0D0] hover:bg-[#40E0D0] hover:text-white h-12 px-8">
                Посмотреть площадки
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div>
                <div className="text-3xl text-gray-900" style={{ fontWeight: 700 }}>500+</div>
                <div className="text-sm text-gray-500">Площадок</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900" style={{ fontWeight: 700 }}>10K+</div>
                <div className="text-sm text-gray-500">Мероприятий</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900" style={{ fontWeight: 700 }}>4.9★</div>
                <div className="text-sm text-gray-500">Рейтинг</div>
              </div>
            </div>
          </div>

          {/* Right Content - Mobile Mockup */}
          <div className="relative flex justify-center items-center">
            {/* Decorative circles */}
            <div className="absolute w-[400px] h-[400px] bg-gradient-to-br from-[#40E0D0]/20 to-[#4A90E2]/20 rounded-full blur-3xl"></div>
            
            {/* Phone Mockup */}
            <div className="relative z-10">
              <MobileAppMockup />
            </div>

            {/* Floating elements */}
            <div className="absolute top-20 right-10 bg-white p-4 rounded-2xl shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#40E0D0] to-[#4A90E2] rounded-xl flex items-center justify-center text-white" style={{ fontWeight: 600 }}>
                  24
                </div>
                <div>
                  <div className="text-xs text-gray-500">Декабря</div>
                  <div className="text-sm text-gray-900" style={{ fontWeight: 600 }}>Ваш Той</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-20 left-10 bg-white p-3 rounded-xl shadow-xl animate-float-delayed">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</div>
                <div className="text-sm text-gray-900">Площадка забронирована</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 3s ease-in-out infinite 1.5s;
        }
      `}</style>
    </section>
  );
}

function MobileAppMockup() {
  return (
    <div className="relative w-[280px] h-[580px] bg-gray-900 rounded-[40px] p-3 shadow-2xl">
      {/* Phone frame */}
      <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10"></div>
        
        {/* App Content */}
        <div className="w-full h-full bg-gradient-to-b from-[#87CEEB]/20 to-white p-6 pt-10">
          {/* Header */}
          <div className="mb-6">
            <div className="text-xs text-gray-500 mb-1">Добро пожаловать в</div>
            <div className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>Toi App</div>
          </div>

          {/* Quick actions */}
          <div className="space-y-3 mb-6">
            <div className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-2xl p-4 text-white">
              <div className="text-sm mb-1">Создать мероприятие</div>
              <div className="text-xs opacity-80">Начните планировать свой Той</div>
            </div>
            
            <div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
              <div className="text-sm text-gray-900 mb-1">Мои мероприятия</div>
              <div className="text-xs text-gray-500">2 активных</div>
            </div>
          </div>

          {/* Venue preview */}
          <div className="text-xs text-gray-500 mb-2">Рекомендуемые площадки</div>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm">
            <div className="h-24 bg-gradient-to-r from-[#40E0D0]/20 to-[#4A90E2]/20"></div>
            <div className="p-3">
              <div className="text-sm text-gray-900 mb-1" style={{ fontWeight: 600 }}>Ресторан "Алатоо"</div>
              <div className="text-xs text-gray-500">до 150 гостей • 50,000 сом</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
