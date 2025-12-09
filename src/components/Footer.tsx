import { Logo } from "./Logo";
import { KyrgyzBorder } from "./KyrgyzPattern";
import { Mail, Phone, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  const footerLinks = {
    product: [
      { label: "О приложении", href: "#about" },
      { label: "Функции", href: "#features" },
      { label: "Площадки", href: "#venues" },
      { label: "Скачать", href: "#download" }
    ],
    support: [
      { label: "Помощь", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Контакты", href: "#footer" },
      { label: "Политика", href: "#" }
    ],
    company: [
      { label: "О нас", href: "#" },
      { label: "Блог", href: "#" },
      { label: "Карьера", href: "#" },
      { label: "Партнёры", href: "#" }
    ]
  };

  return (
    <footer id="footer" className="bg-gray-50 relative overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0">
        <KyrgyzBorder className="h-8 text-[#40E0D0]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company info */}
          <div className="lg:col-span-1 space-y-6">
            <Logo />
            <p className="text-gray-600 text-sm leading-relaxed">
              Современное приложение для организации мероприятий в Кыргызстане. Создавайте незабываемые той с Toi App.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-[#40E0D0] hover:shadow-md transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-[#40E0D0] hover:shadow-md transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-[#40E0D0] hover:shadow-md transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-gray-900 mb-4" style={{ fontWeight: 600 }}>Продукт</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-600 hover:text-[#40E0D0] transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="text-gray-900 mb-4" style={{ fontWeight: 600 }}>Поддержка</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-600 hover:text-[#40E0D0] transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-gray-900 mb-4" style={{ fontWeight: 600 }}>Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-[#40E0D0] flex-shrink-0 mt-0.5" />
                <a href="mailto:info@toiapp.kg" className="text-gray-600 hover:text-[#40E0D0] transition-colors">
                  info@toiapp.kg
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Phone className="w-5 h-5 text-[#40E0D0] flex-shrink-0 mt-0.5" />
                <a href="tel:+996555123456" className="text-gray-600 hover:text-[#40E0D0] transition-colors">
                  +996 555 123 456
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[#40E0D0] flex-shrink-0 mt-0.5" />
                <span className="text-gray-600">
                  г. Бишкек, проспект Чуй 265
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MessageCircle className="w-5 h-5 text-[#40E0D0] flex-shrink-0 mt-0.5" />
                <a href="https://wa.me/996555123456" className="text-gray-600 hover:text-[#40E0D0] transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2024 Toi App. Все права защищены.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-[#40E0D0] transition-colors">
                Условия использования
              </a>
              <a href="#" className="text-gray-500 hover:text-[#40E0D0] transition-colors">
                Конфиденциальность
              </a>
              <a href="#" className="text-gray-500 hover:text-[#40E0D0] transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative pattern */}
      <div className="h-2 bg-gradient-to-r from-[#40E0D0] via-[#4A90E2] to-[#87CEEB]"></div>
    </footer>
  );
}
