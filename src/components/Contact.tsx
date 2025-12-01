import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for contacting us! We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-green-600 mb-4">Contact Us</h2>
          <h3 className="text-gray-900 mb-6">
            Get in Touch
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Have questions about our services? Need a custom quote? Our team is here to help you find the perfect waste management solution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-gray-700 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select a service</option>
                    <option value="residential">Residential Collection</option>
                    <option value="commercial">Commercial Services</option>
                    <option value="recycling">Recycling Programs</option>
                    <option value="bulk">Bulk Waste Removal</option>
                    <option value="dumpster">Roll-Off Dumpsters</option>
                    <option value="organic">Organic Waste</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your waste management needs..."
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h5 className="text-gray-900 mb-2">Phone</h5>
              <p className="text-gray-600 mb-2">1-800-ECO-WASTE</p>
              <p className="text-gray-600">(1-800-326-9278)</p>
              <p className="text-gray-500 mt-2">Mon-Fri: 7AM - 7PM</p>
              <p className="text-gray-500">Sat: 8AM - 5PM</p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h5 className="text-gray-900 mb-2">Email</h5>
              <p className="text-gray-600">info@ecowaste.com</p>
              <p className="text-gray-600">support@ecowaste.com</p>
              <p className="text-gray-500 mt-2">Response within 24 hours</p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h5 className="text-gray-900 mb-2">Office Location</h5>
              <p className="text-gray-600">1234 Green Street</p>
              <p className="text-gray-600">Suite 500</p>
              <p className="text-gray-600">Eco City, EC 12345</p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h5 className="text-gray-900 mb-2">Emergency Support</h5>
              <p className="text-gray-600 mb-2">24/7 Emergency Line:</p>
              <p className="text-gray-600">1-800-ECO-HELP</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
