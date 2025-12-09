import { Check } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Создай мероприятие",
    description: "Выберите тип мероприятия и укажите основные детали — название, дату и место",
    mockupBg: "from-[#40E0D0]/20 to-[#87CEEB]/20",
    features: ["Выбор типа той", "Название события", "Дата и время"]
  },
  {
    number: "02",
    title: "Укажи дату, гостей, бюджет",
    description: "Добавьте список гостей, установите бюджет и контролируйте все расходы",
    mockupBg: "from-[#4A90E2]/20 to-[#40E0D0]/20",
    features: ["Список гостей", "Планировщик бюджета", "Трекинг расходов"]
  },
  {
    number: "03",
    title: "Найди подходящую площадку",
    description: "Просмотрите сотни проверенных площадок на ��арте и выберите идеальную",
    mockupBg: "from-[#87CEEB]/20 to-[#4A90E2]/20",
    features: ["Карта площадок", "Фильтры поиска", "Отзывы и рейтинг"]
  },
  {
    number: "04",
    title: "Свяжись с владельцем",
    description: "Свяжитесь с владельцем площадки через WhatsApp и организуйте всё легко",
    mockupBg: "from-[#40E0D0]/20 to-[#4A90E2]/20",
    features: ["Прямая связь", "Быстрый ответ", "Подтверждение брони"]
  }
];

export function HowItWorksSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-[#F5E6D3]/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#40E0D0" opacity="0.2"/>
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#dots)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-[#4A90E2]/10 rounded-full text-[#4A90E2] text-sm mb-4" style={{ fontWeight: 500 }}>
            Как это работает
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '48px', fontWeight: 700 }}>
            4 простых шага до <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">идеального той</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            От идеи до реализации — Toi App проведёт вас через весь процесс организации
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <div className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
      {/* Content */}
      <div className={`space-y-6 ${!isEven ? 'lg:order-2' : ''}`}>
        <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#40E0D0]/10 to-[#4A90E2]/10 rounded-full">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]" style={{ fontSize: '14px', fontWeight: 600 }}>
            Шаг {step.number}
          </span>
        </div>

        <h3 className="text-gray-900" style={{ fontSize: '36px', fontWeight: 700 }}>
          {step.title}
        </h3>

        <p className="text-xl text-gray-600 leading-relaxed">
          {step.description}
        </p>

        <div className="space-y-3 pt-4">
          {step.features.map((feature, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#4A90E2] flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mockup */}
      <div className={`flex justify-center ${!isEven ? 'lg:order-1' : ''}`}>
        <div className="relative">
          {/* Decorative background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${step.mockupBg} rounded-3xl blur-2xl opacity-50 scale-110`}></div>
          
          {/* Phone mockup */}
          <div className="relative z-10 w-[260px] h-[520px] bg-gray-900 rounded-[36px] p-2 shadow-2xl">
            <div className="w-full h-full bg-white rounded-[28px] overflow-hidden">
              {/* Screen content based on step */}
              <StepMockupContent step={index + 1} mockupBg={step.mockupBg} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepMockupContent({ step, mockupBg }: { step: number; mockupBg: string }) {
  return (
    <div className={`w-full h-full bg-gradient-to-b ${mockupBg} p-4 pt-8`}>
      {/* Status bar */}
      <div className="flex justify-between items-center mb-6 text-xs text-gray-600">
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 border border-gray-400 rounded-sm"></div>
          <div className="w-4 h-4 border border-gray-400 rounded-sm"></div>
          <div className="w-4 h-4 border border-gray-400 rounded-sm"></div>
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="text-lg text-gray-900" style={{ fontWeight: 600 }}>Создать мероприятие</div>
          <div className="bg-white rounded-xl p-3 space-y-2">
            <div className="text-xs text-gray-500">Тип мероприятия</div>
            <div className="text-sm text-gray-900">Свадьба</div>
          </div>
          <div className="bg-white rounded-xl p-3 space-y-2">
            <div className="text-xs text-gray-500">Название</div>
            <div className="text-sm text-gray-900">Наша свадьба</div>
          </div>
          <div className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-xl p-3 text-center text-white text-sm" style={{ fontWeight: 600 }}>
            Продолжить
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="text-lg text-gray-900" style={{ fontWeight: 600 }}>Планирование</div>
          <div className="bg-white rounded-xl p-3">
            <div className="text-xs text-gray-500 mb-2">Гости</div>
            <div className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>120</div>
          </div>
          <div className="bg-white rounded-xl p-3">
            <div className="text-xs text-gray-500 mb-2">Бюджет</div>
            <div className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>500,000 ⊆</div>
          </div>
          <div className="bg-white rounded-xl p-3">
            <div className="text-xs text-gray-500 mb-1">Прогресс</div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-3/5 bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]"></div>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <div className="text-lg text-gray-900" style={{ fontWeight: 600 }}>Найти площадку</div>
          <div className="bg-white rounded-xl h-32 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#40E0D0]/20 to-[#4A90E2]/20 flex items-center justify-center">
              <div className="text-4xl">🗺️</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-3">
            <div className="flex gap-2 mb-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#40E0D0]/30 to-[#4A90E2]/30 rounded-lg"></div>
              <div className="flex-1">
                <div className="text-sm text-gray-900 mb-1" style={{ fontWeight: 600 }}>Ресторан "Ала-Тоо"</div>
                <div className="text-xs text-gray-500">150 гостей</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-3">
          <div className="text-lg text-gray-900" style={{ fontWeight: 600 }}>Связь с владельцем</div>
          <div className="bg-white rounded-xl p-3">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#40E0D0] to-[#4A90E2] rounded-full"></div>
              <div>
                <div className="text-sm text-gray-900" style={{ fontWeight: 600 }}>Ресторан "Ала-Тоо"</div>
                <div className="text-xs text-gray-500">Владелец</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="bg-gray-100 rounded-lg p-2 text-xs text-gray-700">
                Здравствуйте! Хотим забронировать площадку
              </div>
              <div className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-lg p-2 text-xs text-white ml-auto max-w-[80%]">
                Конечно! Какая дата?
              </div>
            </div>
          </div>
          <div className="bg-green-500 rounded-xl p-3 text-center text-white text-sm flex items-center justify-center gap-2">
            <div className="text-lg">📱</div>
            <span>Открыть WhatsApp</span>
          </div>
        </div>
      )}
    </div>
  );
}
