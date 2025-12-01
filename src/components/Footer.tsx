import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white">♻️</span>
              </div>
              <span>EcoWaste Solutions</span>
            </div>
            <p className="text-gray-400 mb-6">
              Leading the way in sustainable waste management and environmental stewardship.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#services" className="hover:text-green-400 transition">Residential Collection</a></li>
              <li><a href="#services" className="hover:text-green-400 transition">Commercial Services</a></li>
              <li><a href="#services" className="hover:text-green-400 transition">Recycling Programs</a></li>
              <li><a href="#services" className="hover:text-green-400 transition">Bulk Waste Removal</a></li>
              <li><a href="#services" className="hover:text-green-400 transition">Roll-Off Dumpsters</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-green-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Careers</a></li>
              <li><a href="#environmental" className="hover:text-green-400 transition">Sustainability</a></li>
              <li><a href="#" className="hover:text-green-400 transition">News & Blog</a></li>
              <li><a href="#contact" className="hover:text-green-400 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6">Resources</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#schedule" className="hover:text-green-400 transition">Collection Schedule</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Recycling Guide</a></li>
              <li><a href="#" className="hover:text-green-400 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Payment Options</a></li>
              <li><a href="#" className="hover:text-green-400 transition">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">
              © 2025 EcoWaste Solutions. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-green-400 transition">Terms of Service</a>
              <a href="#" className="hover:text-green-400 transition">Privacy Policy</a>
              <a href="#" className="hover:text-green-400 transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
