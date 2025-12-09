export function UIGallerySection() {
  const screens = [
    {
      title: "Главный экран",
      bgColor: "from-[#87CEEB]/20 to-white",
      content: "home"
    },
    {
      title: "Создание той",
      bgColor: "from-[#40E0D0]/20 to-white",
      content: "create"
    },
    {
      title: "Список площадок",
      bgColor: "from-[#4A90E2]/20 to-white",
      content: "venues"
    },
    {
      title: "Карточка площадки",
      bgColor: "from-[#F5E6D3] to-white",
      content: "venue-detail"
    },
    {
      title: "Панель организации",
      bgColor: "from-[#40E0D0]/20 to-[#87CEEB]/20",
      content: "dashboard"
    },
    {
      title: "Бюджет",
      bgColor: "from-[#4A90E2]/20 to-white",
      content: "budget"
    },
    {
      title: "Список гостей",
      bgColor: "from-[#87CEEB]/20 to-white",
      content: "guests"
    },
    {
      title: "Персонализация",
      bgColor: "from-[#F5E6D3] to-[#40E0D0]/20",
      content: "personalize"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#40E0D0]/10 rounded-full text-[#40E0D0] text-sm mb-4" style={{ fontWeight: 500 }}>
            Интерфейс приложения
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '48px', fontWeight: 700 }}>
            Удобный и <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">красивый</span> дизайн
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Интуитивный интерфейс, созданный с любовью к деталям и уважением к кыргызской культуре
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {screens.map((screen, index) => (
            <UIScreenCard key={index} screen={screen} />
          ))}
        </div>
      </div>
    </section>
  );
}

function UIScreenCard({ screen }: { screen: any }) {
  return (
    <div className="group cursor-pointer">
      <div className="bg-white rounded-2xl p-3 shadow-sm hover:shadow-xl transition-all duration-300">
        {/* Phone mockup */}
        <div className="bg-gray-900 rounded-2xl p-2 mb-3 aspect-[9/16] overflow-hidden">
          <div className={`w-full h-full bg-gradient-to-b ${screen.bgColor} rounded-xl overflow-hidden`}>
            <ScreenContent type={screen.content} />
          </div>
        </div>
        
        {/* Label */}
        <div className="text-center">
          <div className="text-sm text-gray-700" style={{ fontWeight: 500 }}>{screen.title}</div>
        </div>
      </div>
    </div>
  );
}

function ScreenContent({ type }: { type: string }) {
  const baseClasses = "p-3 h-full overflow-hidden";

  if (type === "home") {
    return (
      <div className={baseClasses}>
        <div className="mb-3 text-xs text-gray-600">Добро пожаловать</div>
        <div className="text-sm mb-3" style={{ fontWeight: 600 }}>Toi App</div>
        <div className="space-y-2">
          <div className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-lg p-2 text-white text-xs">Создать той</div>
          <div className="bg-white border border-gray-200 rounded-lg p-2 text-xs">Мои мероприятия</div>
          <div className="bg-white border border-gray-200 rounded-lg p-2 text-xs">Площадки</div>
        </div>
      </div>
    );
  }

  if (type === "create") {
    return (
      <div className={baseClasses}>
        <div className="text-sm mb-3" style={{ fontWeight: 600 }}>Новое мероприятие</div>
        <div className="space-y-2">
          <div className="bg-white rounded-lg p-2">
            <div className="text-[10px] text-gray-500 mb-1">Тип</div>
            <div className="text-xs">Свадьба</div>
          </div>
          <div className="bg-white rounded-lg p-2">
            <div className="text-[10px] text-gray-500 mb-1">Дата</div>
            <div className="text-xs">15 января</div>
          </div>
          <div className="bg-white rounded-lg p-2">
            <div className="text-[10px] text-gray-500 mb-1">Гостей</div>
            <div className="text-xs">100</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "venues") {
    return (
      <div className={baseClasses}>
        <div className="text-sm mb-2" style={{ fontWeight: 600 }}>Площадки</div>
        <div className="bg-white/80 rounded-lg h-16 mb-2 flex items-center justify-center text-xs">🗺️ Карта</div>
        <div className="space-y-2">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white rounded-lg p-2 flex gap-2">
              <div className="w-12 h-12 bg-gradient-to-br from-[#40E0D0]/20 to-[#4A90E2]/20 rounded-md flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] truncate">Ресторан {i}</div>
                <div className="text-[8px] text-gray-500">50,000 ⊆</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "venue-detail") {
    return (
      <div className={baseClasses}>
        <div className="bg-gradient-to-br from-[#40E0D0]/30 to-[#4A90E2]/30 rounded-lg h-20 mb-2"></div>
        <div className="text-xs mb-1" style={{ fontWeight: 600 }}>Ресторан "Ала-Тоо"</div>
        <div className="text-[10px] text-gray-600 mb-2">150 гостей • 4.8★</div>
        <div className="flex gap-1 mb-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex-1 h-8 bg-white/80 rounded"></div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] rounded-lg p-2 text-center text-white text-[10px]">
          Связаться
        </div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div className={baseClasses}>
        <div className="text-sm mb-3" style={{ fontWeight: 600 }}>Моя свадьба</div>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div className="bg-white rounded-lg p-2">
            <div className="text-[10px] text-gray-500">Дней</div>
            <div className="text-xs" style={{ fontWeight: 600 }}>45</div>
          </div>
          <div className="bg-white rounded-lg p-2">
            <div className="text-[10px] text-gray-500">Гостей</div>
            <div className="text-xs" style={{ fontWeight: 600 }}>120</div>
          </div>
        </div>
        <div className="space-y-1">
          <div className="bg-white rounded p-1 text-[10px] flex justify-between">
            <span>Площадка</span>
            <span className="text-green-500">✓</span>
          </div>
          <div className="bg-white rounded p-1 text-[10px] flex justify-between">
            <span>Кейтеринг</span>
            <span className="text-yellow-500">⋯</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "budget") {
    return (
      <div className={baseClasses}>
        <div className="text-sm mb-3" style={{ fontWeight: 600 }}>Бюджет</div>
        <div className="bg-white rounded-lg p-2 mb-3">
          <div className="text-[10px] text-gray-500 mb-1">Общий бюджет</div>
          <div className="text-lg" style={{ fontWeight: 700 }}>500,000 ⊆</div>
        </div>
        <div className="space-y-2">
          <div className="bg-white rounded-lg p-2 flex justify-between items-center">
            <div className="text-[10px]">Площадка</div>
            <div className="text-[10px]" style={{ fontWeight: 600 }}>200K</div>
          </div>
          <div className="bg-white rounded-lg p-2 flex justify-between items-center">
            <div className="text-[10px]">Кейтеринг</div>
            <div className="text-[10px]" style={{ fontWeight: 600 }}>150K</div>
          </div>
          <div className="bg-white rounded-lg p-2 flex justify-between items-center">
            <div className="text-[10px]">Декор</div>
            <div className="text-[10px]" style={{ fontWeight: 600 }}>100K</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "guests") {
    return (
      <div className={baseClasses}>
        <div className="text-sm mb-3" style={{ fontWeight: 600 }}>Гости</div>
        <div className="bg-white rounded-lg p-2 mb-2">
          <div className="flex justify-between text-[10px] mb-1">
            <span>Подтвердили</span>
            <span style={{ fontWeight: 600 }}>85/120</span>
          </div>
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]" style={{ width: '70%' }}></div>
          </div>
        </div>
        <div className="space-y-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-lg p-2 flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-[#40E0D0] to-[#4A90E2] rounded-full flex-shrink-0"></div>
              <div className="text-[10px]">Гость {i}</div>
              <div className="ml-auto text-green-500 text-xs">✓</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "personalize") {
    return (
      <div className={baseClasses}>
        <div className="text-sm mb-3" style={{ fontWeight: 600 }}>Оформление</div>
        <div className="bg-white rounded-lg p-2 mb-2">
          <div className="text-[10px] text-gray-500 mb-2">Цветовая тема</div>
          <div className="flex gap-1">
            {['#40E0D0', '#4A90E2', '#F5E6D3', '#87CEEB'].map((color) => (
              <div key={color} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: color }}></div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-lg p-2 mb-2">
          <div className="text-[10px] text-gray-500 mb-1">Стиль</div>
          <div className="text-xs">Современный</div>
        </div>
        <div className="bg-white rounded-lg p-2">
          <div className="text-[10px] text-gray-500 mb-1">Узоры</div>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 bg-gradient-to-br from-[#40E0D0]/20 to-[#4A90E2]/20 rounded border border-gray-200"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <div className={baseClasses}></div>;
}
