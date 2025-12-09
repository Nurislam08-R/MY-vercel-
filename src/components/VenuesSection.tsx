import { ImageWithFallback } from "./figma/ImageWithFallback";
import { MapPin, Users, Star, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { KyrgyzBorder } from "./KyrgyzPattern";

const venues = [
  {
    name: "Ресторан \"Ала-Тоо\"",
    image: "https://images.unsplash.com/photo-1761110787206-2cc164e4913c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHZlbnVlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjQ1ODE0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    capacity: 150,
    price: "50,000",
    rating: 4.8,
    location: "Бишкек, ул. Чуй 125"
  },
  {
    name: "Банкетный зал \"Небесный\"",
    image: "https://images.unsplash.com/photo-1675247488725-22d1b78e75db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYW5xdWV0JTIwaGFsbHxlbnwxfHx8fDE3NjQ1NTAyNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    capacity: 200,
    price: "75,000",
    rating: 4.9,
    location: "Бишкек, проспект Манаса"
  },
  {
    name: "Площадка на природе \"Иссык-Куль\"",
    image: "https://images.unsplash.com/photo-1578730169862-749bbdc763a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBvdXRkb29yfGVufDF8fHx8MTc2NDU0MDg3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    capacity: 300,
    price: "100,000",
    rating: 5.0,
    location: "Чолпон-Ата, берег Иссык-Куля"
  },
  {
    name: "Традиционный комплекс \"Юрта\"",
    image: "https://images.unsplash.com/photo-1668687524808-ef90e2a62429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxreXJneXolMjBjZWxlYnJhdGlvbiUyMHdlZGRpbmd8ZW58MXx8fHwxNzY0NTgxNDU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    capacity: 100,
    price: "40,000",
    rating: 4.7,
    location: "Ала-Арча, горная долина"
  }
];

export function VenuesSection() {
  return (
    <section id="venues" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative border */}
      <div className="absolute top-0 left-0 right-0">
        <KyrgyzBorder className="h-8 text-[#40E0D0]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#4A90E2]/10 rounded-full text-[#4A90E2] text-sm mb-4" style={{ fontWeight: 500 }}>
            Площадки
          </div>
          <h2 className="text-gray-900 mb-4" style={{ fontSize: '48px', fontWeight: 700 }}>
            Площадки <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#4A90E2]">рядом с вами</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Более 500 проверенных площадок для любого типа мероприятий по всему Кыргызстану
          </p>
        </div>

        {/* Map preview */}
        <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
          <div className="relative h-96 bg-gradient-to-br from-[#87CEEB]/30 to-[#40E0D0]/30">
            {/* Simplified map illustration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl mb-4">🗺️</div>
                <div className="text-2xl text-gray-700" style={{ fontWeight: 600 }}>Интерактивная карта площадок</div>
                <div className="text-gray-600">Найдите идеальное место рядом с вами</div>
              </div>
            </div>

            {/* Map pins */}
            <div className="absolute top-20 left-1/4 w-8 h-8 bg-[#40E0D0] rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="absolute top-32 right-1/3 w-8 h-8 bg-[#4A90E2] rounded-full flex items-center justify-center text-white shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}>
              <MapPin className="w-5 h-5" />
            </div>
            <div className="absolute bottom-24 left-1/2 w-8 h-8 bg-[#40E0D0] rounded-full flex items-center justify-center text-white shadow-lg animate-bounce" style={{ animationDelay: '0.4s' }}>
              <MapPin className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Venue cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue, index) => (
            <VenueCard key={index} venue={venue} />
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-12">
          <Button variant="outline" className="border-2 border-[#40E0D0] text-[#40E0D0] hover:bg-[#40E0D0] hover:text-white h-12 px-8">
            Посмотреть все площадки
          </Button>
        </div>
      </div>

      {/* Decorative border */}
      <div className="absolute bottom-0 left-0 right-0">
        <KyrgyzBorder className="h-8 text-[#4A90E2]" />
      </div>
    </section>
  );
}

function VenueCard({ venue }: { venue: typeof venues[0] }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-[#40E0D0]/30 hover:shadow-xl transition-all duration-300 cursor-pointer">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={venue.image}
          alt={venue.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1 shadow-lg">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm text-gray-900" style={{ fontWeight: 600 }}>{venue.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Name */}
        <h3 className="text-gray-900" style={{ fontSize: '16px', fontWeight: 600 }}>
          {venue.name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-[#40E0D0]" />
          <span className="text-xs">{venue.location}</span>
        </div>

        {/* Details */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2 text-gray-700">
            <Users className="w-4 h-4 text-[#4A90E2]" />
            <span className="text-sm">до {venue.capacity}</span>
          </div>
          <div className="text-gray-900" style={{ fontWeight: 700 }}>
            {venue.price} ⊆
          </div>
        </div>

        {/* CTA Button */}
        <Button className="w-full bg-gradient-to-r from-[#40E0D0] to-[#4A90E2] hover:opacity-90 text-white text-sm h-9">
          <MessageCircle className="w-4 h-4 mr-2" />
          Написать владельцу
        </Button>
      </div>
    </div>
  );
}
