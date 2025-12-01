import { Leaf, Droplet, Wind, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  { value: "85%", label: "Waste Diverted from Landfills", icon: Leaf },
  { value: "500K", label: "Tons Recycled Annually", icon: Droplet },
  { value: "40%", label: "Carbon Emission Reduction", icon: Wind },
  { value: "100%", label: "Renewable Energy Fleet", icon: Zap }
];

const initiatives = [
  {
    title: "Zero-Waste Goals",
    description: "Committed to diverting 90% of waste from landfills by 2030 through advanced recycling and composting programs."
  },
  {
    title: "Clean Energy Fleet",
    description: "Converting our entire fleet to electric and CNG-powered vehicles to reduce carbon emissions and improve air quality."
  },
  {
    title: "Community Education",
    description: "Providing resources and workshops to help residents and businesses implement sustainable waste practices."
  },
  {
    title: "Circular Economy",
    description: "Partnering with local businesses to turn waste into valuable resources, creating a sustainable circular economy."
  }
];

export function Environmental() {
  return (
    <section id="environmental" className="py-20 px-6 lg:px-12 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-green-600 mb-4">Environmental Impact</h2>
          <h3 className="text-gray-900 mb-6">
            Building a Sustainable Future
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Our commitment to environmental stewardship goes beyond waste collection. We're actively working to reduce our carbon footprint and promote sustainable practices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm text-center border border-green-100">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-green-600" />
              </div>
              <div className="text-gray-900 mb-2">{stat.value}</div>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-96 rounded-xl overflow-hidden shadow-xl order-2 lg:order-1">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1528122819723-9dca3a31295d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVudmlyb25tZW50JTIwc3VzdGFpbmFiaWxpdHl8ZW58MXx8fHwxNzY0NDAzNTU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Green Environment"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-gray-900 mb-8">Our Environmental Initiatives</h3>
            <div className="space-y-6">
              {initiatives.map((initiative, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="text-gray-900 mb-2">{initiative.title}</h5>
                    <p className="text-gray-600">{initiative.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 lg:p-12 rounded-xl shadow-sm border border-green-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-gray-900 mb-4">Recycling Made Simple</h4>
              <p className="text-gray-600 mb-6">
                Our single-stream recycling program makes it easy to recycle. Simply place all recyclable materials in one bin, and we'll sort them at our state-of-the-art facility.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    ♻️
                  </div>
                  <span className="text-gray-700">Paper & Cardboard</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    🍶
                  </div>
                  <span className="text-gray-700">Plastic Bottles & Containers</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    🥫
                  </div>
                  <span className="text-gray-700">Metal Cans & Aluminum</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    🍾
                  </div>
                  <span className="text-gray-700">Glass Bottles & Jars</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-8 rounded-xl text-white">
              <h4 className="mb-4">Download Our Recycling Guide</h4>
              <p className="mb-6">
                Get our comprehensive guide to learn what can and cannot be recycled, along with tips for reducing waste at home.
              </p>
              <button className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-50 transition">
                Download PDF Guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
