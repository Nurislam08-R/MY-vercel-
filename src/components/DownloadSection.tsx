import { Button } from "./ui/button";
import { Download, Apple, Smartphone } from "lucide-react";
import { KyrgyzPattern } from "./KyrgyzPattern";

export function DownloadSection() {
  return (
    <section id="download" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-0 w-96 h-96 bg-[#40E0D0]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4A90E2]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <KyrgyzPattern className="w-full h-full text-[#40E0D0]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-[#40E0D0]/10 rounded-full text-[#40E0D0] text-sm mb-4" style={{ fontWeight: 500 }}>
              Скачать приложение
            </div>

            <h2 className="text-gray-900" style={{ fontSize: '48px', fontWeight: 700, lineHeight: 1.1 }}>
              Начни организовывать свой <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">той</span> прямо сейчас
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed">
              Бесплатное приложение доступно для iOS и Android. Загрузите сегодня и планируйте идеальное мероприятие!
            </p>

            {/* Features list */}
            <div className="space-y-3">
              {[
                "✨ Бесплатное скачивание",
                "🎯 Простая регистрация",
                "🔒 Безопасность данных",
                "📞 Круглосуточная поддержка"
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3 text-gray-700">
                  <span className="text-lg">{feature.split(' ')[0]}</span>
                  <span>{feature.split(' ').slice(1).join(' ')}</span>
                </div>
              ))}
            </div>

            {/* Download buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-gray-900 hover:bg-gray-800 text-white h-14 px-6 rounded-2xl">
                <Apple className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="text-xs opacity-80">Загрузить в</div>
                  <div style={{ fontWeight: 600 }}>App Store</div>
                </div>
              </Button>

              <Button className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] hover:opacity-90 text-white h-14 px-6 rounded-2xl">
                <Smartphone className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="text-xs opacity-90">Доступно в</div>
                  <div style={{ fontWeight: 600 }}>Google Play</div>
                </div>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl text-gray-900 mb-1" style={{ fontWeight: 700 }}>10K+</div>
                <div className="text-sm text-gray-500">Скачиваний</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900 mb-1" style={{ fontWeight: 700 }}>4.9/5</div>
                <div className="text-sm text-gray-500">Рейтинг</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900 mb-1" style={{ fontWeight: 700 }}>99%</div>
                <div className="text-sm text-gray-500">Довольны</div>
              </div>
            </div>
          </div>

          {/* Right content - Enhanced phone mockup */}
          <div className="relative flex justify-center">
            {/* Decorative circles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[450px] h-[450px] bg-gradient-to-br from-[#40E0D0]/20 to-[#4A90E2]/20 rounded-full blur-3xl"></div>
            </div>

            {/* Multiple phone mockups */}
            <div className="relative z-10">
              <PhoneMockupWithScreens />
            </div>

            {/* Floating download icon */}
            <div className="absolute top-10 right-10 w-16 h-16 bg-white rounded-full shadow-2xl flex items-center justify-center animate-bounce">
              <Download className="w-8 h-8 text-[#40E0D0]" />
            </div>

            {/* Rating badge */}
            <div className="absolute bottom-20 left-10 bg-white p-4 rounded-2xl shadow-2xl">
              <div className="flex items-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <div className="text-sm text-gray-600">Более 10,000 отзывов</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneMockupWithScreens() {
  return (
    <div className="relative">
      {/* Main phone */}
      <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[48px] p-3 shadow-2xl">
        <div className="w-full h-full bg-white rounded-[40px] overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-gray-900 rounded-b-3xl z-10"></div>

          {/* Screen content - Download/Welcome screen */}
          <div className="w-full h-full bg-gradient-to-b from-[#40E0D0]/10 to-white p-8 pt-12 flex flex-col">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#40E0D0] to-[#4A90E2] rounded-3xl flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 8 L26 14 L32 12 L28 20 L32 28 L26 26 L20 32 L14 26 L8 28 L12 20 L8 12 L14 14 L20 8Z" fill="white"/>
                </svg>
              </div>
              <div className="text-2xl text-gray-900 mb-1" style={{ fontWeight: 700 }}>Toi App</div>
              <div className="text-sm text-gray-500">Event Organizer</div>
            </div>

            {/* Welcome text */}
            <div className="flex-1 flex flex-col justify-center space-y-6 text-center">
              <div>
                <div className="text-xl text-gray-900 mb-2" style={{ fontWeight: 600 }}>Добро пожаловать!</div>
                <div className="text-sm text-gray-600">Организуйте мероприятия легко и просто</div>
              </div>

              {/* Features */}
              <div className="space-y-3 text-left">
                {[
                  { icon: "🎉", text: "Создание мероприятий" },
                  { icon: "📍", text: "Поиск площадок" },
                  { icon: "💰", text: "Контроль бюджета" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-auto">
              <div className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-2xl p-4 text-center text-white" style={{ fontWeight: 600 }}>
                Начать
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
