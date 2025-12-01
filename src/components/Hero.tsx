import { Phone, Mail, LogIn } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { LoginModal } from "./LoginModal";

export function Hero() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  return (
    <div className="relative h-screen">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1762805544550-f12a8ebceb2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXN0ZSUyMG1hbmFnZW1lbnQlMjB0cnVja3xlbnwxfHx8fDE3NjQ0MzgyOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Waste Management Truck"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-700/70"></div>
      </div>

      <nav className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
            <span className="text-white">♻️</span>
          </div>
          <span className="text-white">EcoWaste Solutions</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-white">
          <a
            href="#services"
            className="hover:text-green-300 transition"
          >
            Services
          </a>
          <a
            href="#schedule"
            className="hover:text-green-300 transition"
          >
            Schedule
          </a>
          <a
            href="#classifier"
            className="hover:text-green-300 transition"
          >
            Waste Classifier
          </a>
          <a
            href="#giveaway"
            className="hover:text-green-300 transition"
          >
            Free Giveaway
          </a>
          <a
            href="#contact"
            className="hover:text-green-300 transition"
          >
            Contact
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:1-800-ECO-WASTE"
            className="flex items-center gap-2 text-white hover:text-green-300 transition"
          >
            <Phone className="w-5 h-5" />
            <span className="hidden sm:inline">
              1-800-ECO-WASTE
            </span>
          </a>
          <button
            onClick={() => setIsLoginOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white border border-white/30 rounded-lg hover:bg-white/20 transition backdrop-blur-sm"
          >
            <LogIn className="w-5 h-5" />
            <span>Login</span>
          </button>
        </div>
      </nav>

      <div className="relative z-10 flex flex-col items-center justify-center h-[calc(100%-88px)] text-center px-6">
        <h1 className="text-white text-5xl md:text-6xl lg:text-7xl max-w-4xl mb-6">
          Sustainable Waste Management Solutions
        </h1>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl mb-8">
          Professional waste collection, recycling, and disposal
          services for residential and commercial properties
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Get Started
          </a>
          <a
            href="#services"
            className="px-8 py-4 bg-white/10 text-white border-2 border-white rounded-lg hover:bg-white/20 transition backdrop-blur-sm"
          >
            Our Services
          </a>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}