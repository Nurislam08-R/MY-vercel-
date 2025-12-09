import { Calendar, MapPin, MessageCircle, DollarSign, Users, Palette, Navigation } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Создание мероприятий",
    description: "Легко создавайте и настраивайте любые виды мероприятий — от свадьбы до корпоратива"
  },
  {
    icon: MapPin,
    title: "Поиск площадок на карте",
    description: "Находите идеальное место для вашего той среди сотен проверенных площадок"
  },
  {
    icon: MessageCircle,
    title: "Связь через WhatsApp",
    description: "Свяжитесь с владельцами площадок напрямую через удобный мессенджер"
  },
  {
    icon: DollarSign,
    title: "Планирование бюджета",
    description: "Контролируйте расходы и планируйте бюджет вашего мероприятия с точностью"
  },
  {
    icon: Users,
    title: "Список гостей",
    description: "Управляйте приглашениями и следите за подтверждениями гостей"
  },
  {
    icon: Palette,
    title: "Персонализация",
    description: "Настраивайте оформление и тему вашего мероприятия под свой стиль"
  },
  {
    icon: Navigation,
    title: "Карта и маршруты",
    description: "Делитесь геолокацией площадки и помогайте гостям найти путь"
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#40E0D0]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4A90E2]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#40E0D0]/10 rounded-full text-[#40E0D0] text-sm mb-4" style={{ fontWeight: 500 }}>
            Возможности
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '48px', fontWeight: 700 }}>
            Всё что нужно для <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">идеального той</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Toi App объединяет все инструменты для организации мероприятий в одном удобном приложении
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  index 
}: { 
  icon: any; 
  title: string; 
  description: string;
  index: number;
}) {
  const colors = [
    "from-[#40E0D0] to-[#87CEEB]",
    "from-[#4A90E2] to-[#40E0D0]",
    "from-[#87CEEB] to-[#4A90E2]"
  ];
  
  const gradientColor = colors[index % colors.length];

  return (
    <div className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#40E0D0]/30 hover:shadow-xl transition-all duration-300 cursor-pointer">
      {/* Icon */}
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradientColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </div>

      {/* Content */}
      <h3 className="text-gray-900 mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>

      {/* Decorative border */}
      <div className="mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-full transition-all duration-500"></div>
    </div>
  );
}
