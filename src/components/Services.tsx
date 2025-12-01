import { Home, Building2, Recycle, Trash2, Package, Leaf } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const services = [
  {
    icon: Home,
    title: "Residential Collection",
    description: "Weekly curbside pickup for household waste and recycling with flexible scheduling options.",
    features: ["Weekly pickup", "Curbside service", "Multiple bin sizes"]
  },
  {
    icon: Building2,
    title: "Commercial Services",
    description: "Customized waste solutions for businesses of all sizes with daily or on-demand collection.",
    features: ["Flexible schedules", "Large containers", "On-site support"]
  },
  {
    icon: Recycle,
    title: "Recycling Programs",
    description: "Comprehensive recycling services for paper, plastic, glass, and metal materials.",
    features: ["Single-stream recycling", "Eco-friendly", "Zero-landfill goals"]
  },
  {
    icon: Trash2,
    title: "Bulk Waste Removal",
    description: "Special pickup services for large items and bulk waste disposal needs.",
    features: ["Furniture removal", "Appliance pickup", "Scheduled service"]
  },
  {
    icon: Package,
    title: "Roll-Off Dumpsters",
    description: "Rental dumpsters for construction, renovation, and large-scale cleanup projects.",
    features: ["Multiple sizes", "Flexible rental", "Quick delivery"]
  },
  {
    icon: Leaf,
    title: "Organic Waste",
    description: "Green waste and composting services for yard debris and organic materials.",
    features: ["Yard waste pickup", "Composting", "Seasonal service"]
  }
];

export function Services() {
  return (
    <div>

      <section id="services" className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-green-600 mb-4">Our Services</h2>
            <h3 className="text-gray-900 mb-6">
              Comprehensive Waste Management Solutions
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              From residential pickup to commercial waste management, we provide reliable and eco-friendly solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition border border-gray-100"
              >
                <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-green-600" />
                </div>
                <h4 className="text-gray-900 mb-3">{service.title}</h4>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-gray-900 mb-6">Why Choose EcoWaste Solutions?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h5 className="text-gray-900 mb-2">Reliable Service</h5>
                    <p className="text-gray-600">On-time pickup with real-time tracking and notification systems.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">♻️</span>
                  </div>
                  <div>
                    <h5 className="text-gray-900 mb-2">Eco-Friendly Approach</h5>
                    <p className="text-gray-600">Committed to reducing landfill waste and maximizing recycling rates.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">💰</span>
                  </div>
                  <div>
                    <h5 className="text-gray-900 mb-2">Competitive Pricing</h5>
                    <p className="text-gray-600">Transparent pricing with no hidden fees and flexible payment options.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjBiaW5zfGVufDF8fHx8MTc2NDQzODI5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Recycling Bins"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
