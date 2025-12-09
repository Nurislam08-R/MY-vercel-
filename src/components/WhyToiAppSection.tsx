import { Clock, Zap, DollarSign, Heart, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Экономит время",
    description: "Всё необходимое для организации мероприятия в одном приложении. Никаких бесконечных звонков и встреч.",
    color: "from-[#40E0D0] to-[#87CEEB]"
  },
  {
    icon: Zap,
    title: "Убирает хаос планирования",
    description: "Структурированный подход к организации. Все задачи, списки и контакты всегда под рукой.",
    color: "from-[#4A90E2] to-[#40E0D0]"
  },
  {
    icon: DollarSign,
    title: "Помогает бюджетировать",
    description: "Контролируйте расходы на каждом этапе. Планируйте бюджет и избегайте неожиданных трат.",
    color: "from-[#87CEEB] to-[#4A90E2]"
  },
  {
    icon: Heart,
    title: "Минус стресс",
    description: "Организация той может быть простой и приятной. Toi App берет всю рутину на себя.",
    color: "from-[#40E0D0] to-[#4A90E2]"
  },
  {
    icon: Sparkles,
    title: "Для всех мероприятий",
    description: "Подходит для любого типа события — от свадьбы до корпоратива, от юбилея до пикника.",
    color: "from-[#4A90E2] to-[#87CEEB]"
  }
];

export function WhyToiAppSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#40E0D0]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#4A90E2]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#40E0D0]/10 rounded-full text-[#40E0D0] text-sm mb-4" style={{ fontWeight: 500 }}>
            Преимущества
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '48px', fontWeight: 700 }}>
            Почему <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">Toi App</span> полезен
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Мы создали приложение, которое делает организацию мероприятий простой, удобной и приятной
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} />
          ))}
        </div>

        {/* Bottom CTA section */}
        <div className="mt-20 bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-3xl p-12 text-center text-white relative overflow-hidden">
          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <pattern id="benefit-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="white"/>
                <circle cx="12" cy="12" r="1" fill="white"/>
              </pattern>
              <rect width="100" height="100" fill="url(#benefit-pattern)"/>
            </svg>
          </div>

          <div className="relative z-10">
            <div className="text-4xl mb-4" style={{ fontWeight: 700 }}>
              Готовы начать?
            </div>
            <p className="text-xl mb-8 opacity-90">
              Присоединяйтесь к тысячам пользователей, которые уже используют Toi App
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="bg-white text-gray-900 px-8 py-3 rounded-full cursor-pointer hover:shadow-2xl transition-shadow" style={{ fontWeight: 600 }}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📱</span>
                  <span>App Store</span>
                </div>
              </div>
              <div className="bg-white text-gray-900 px-8 py-3 rounded-full cursor-pointer hover:shadow-2xl transition-shadow" style={{ fontWeight: 600 }}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🤖</span>
                  <span>Google Play</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ benefit, index }: { benefit: typeof benefits[0]; index: number }) {
  const Icon = benefit.icon;

  return (
    <div className={`group ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
      <div className="bg-white rounded-2xl p-8 h-full border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
        {/* Hover gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

        <div className="relative z-10">
          {/* Icon */}
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-8 h-8 text-white" />
          </div>

          {/* Content */}
          <h3 className="text-gray-900 mb-3" style={{ fontSize: '22px', fontWeight: 600 }}>
            {benefit.title}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {benefit.description}
          </p>
        </div>
      </div>
    </div>
  );
}
