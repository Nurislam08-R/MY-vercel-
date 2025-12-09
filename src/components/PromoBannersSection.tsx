import { ImageWithFallback } from "./figma/ImageWithFallback";
import { KyrgyzPattern } from "./KyrgyzPattern";

const banners = [
  {
    title: "Твой праздник —",
    subtitle: "в твоих руках",
    bgImage: "https://images.unsplash.com/photo-1727892349075-401c9df83995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBjZWxlYnJhdGluZyUyMHBhcnR5fGVufDF8fHx8MTc2NDU4MTQ1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-[#40E0D0]/90 to-[#4A90E2]/90"
  },
  {
    title: "Организуй. Выбирай.",
    subtitle: "Празднуй.",
    bgImage: "https://images.unsplash.com/photo-1529547078401-761086c0a19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFzaWFuJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzY0NTgxNDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-[#4A90E2]/90 to-[#87CEEB]/90"
  },
  {
    title: "Toi App —",
    subtitle: "все мероприятия в одном месте",
    bgImage: "https://images.unsplash.com/photo-1761872936108-ddbafb75180a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxreXJneXolMjBtb3VudGFpbnMlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY0NTgxNDU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-[#87CEEB]/90 to-[#40E0D0]/90"
  },
  {
    title: "Просто создай —",
    subtitle: "Toi App сделает остальное",
    bgImage: "https://images.unsplash.com/photo-1668687524808-ef90e2a62429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxreXJneXolMjBjZWxlYnJhdGlvbiUyMHdlZGRpbmd8ZW58MXx8fHwxNzY0NTgxNDU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-[#40E0D0]/90 to-[#87CEEB]/90"
  }
];

export function PromoBannersSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {banners.map((banner, index) => (
            <PromoBanner key={index} banner={banner} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PromoBanner({ banner, index }: { banner: typeof banners[0]; index: number }) {
  return (
    <div className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
      index === 0 || index === 3 ? 'md:col-span-2' : ''
    } ${index === 0 ? 'h-80' : 'h-64'}`}>
      {/* Background image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={banner.bgImage}
          alt={banner.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${banner.gradient}`}></div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <KyrgyzPattern className="w-full h-full text-white" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-8 relative z-10">
        <div className="space-y-2">
          <div className="text-3xl md:text-4xl lg:text-5xl" style={{ fontWeight: 700, textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
            {banner.title}
          </div>
          <div className="text-2xl md:text-3xl lg:text-4xl opacity-90" style={{ fontWeight: 300, textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
            {banner.subtitle}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-8 right-8 w-16 h-16 border-2 border-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute bottom-8 left-8 w-12 h-12 border-2 border-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
      </div>

      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>
    </div>
  );
}
