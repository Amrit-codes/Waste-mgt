import { Gift, Upload, MapPin, Clock, User } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface GiveawayItem {
  id: string;
  title: string;
  description: string;
  condition: string;
  location: string;
  postedBy: string;
  postedDate: string;
  image: string;
  category: string;
}

const mockItems: GiveawayItem[] = [
  {
    id: "1",
    title: "Wooden Bookshelf",
    description: "5-shelf bookshelf in great condition. Moving and need it gone ASAP. Solid wood construction.",
    condition: "Good",
    location: "North Zone",
    postedBy: "Sarah M.",
    postedDate: "2 days ago",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400",
    category: "Furniture"
  },
  {
    id: "2",
    title: "Kids Bicycle",
    description: "Red bicycle for ages 6-8. Some scratches but fully functional. Includes training wheels.",
    condition: "Good",
    location: "East Zone",
    postedBy: "Mike R.",
    postedDate: "1 day ago",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400",
    category: "Sports"
  },
  {
    id: "3",
    title: "Office Chair",
    description: "Ergonomic office chair with adjustable height. Minor wear on armrests but very comfortable.",
    condition: "Good",
    location: "South Zone",
    postedBy: "Jennifer L.",
    postedDate: "3 days ago",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400",
    category: "Furniture"
  },
  {
    id: "4",
    title: "Kitchen Appliances Set",
    description: "Toaster, blender, and coffee maker. All working perfectly. Upgrading to new set.",
    condition: "Excellent",
    location: "West Zone",
    postedBy: "David K.",
    postedDate: "5 hours ago",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400",
    category: "Appliances"
  }
];

export function Giveaway() {
  const [showForm, setShowForm] = useState(false);
  const [items, setItems] = useState<GiveawayItem[]>(mockItems);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    condition: "",
    location: "",
    postedBy: "",
    category: "",
    image: null as File | null
  });
  const [imagePreview, setImagePreview] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newItem: GiveawayItem = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      condition: formData.condition,
      location: formData.location,
      postedBy: formData.postedBy,
      postedDate: "Just now",
      image: imagePreview || "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400",
      category: formData.category
    };

    setItems([newItem, ...items]);
    setFormData({
      title: "",
      description: "",
      condition: "",
      location: "",
      postedBy: "",
      category: "",
      image: null
    });
    setImagePreview("");
    setShowForm(false);
    alert("Your item has been posted successfully! Thank you for giving back to the community.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="giveaway" className="py-20 px-6 lg:px-12 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-green-600 mb-4">Community Giveaway</h2>
          <h3 className="text-gray-900 mb-6">
            Share Working Items, Reduce Waste
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto mb-8">
            Have items in good condition that you no longer need? Give them a second life by offering them to your community for free. It's a great way to reduce waste and help others!
          </p>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition inline-flex items-center gap-2"
          >
            <Gift className="w-5 h-5" />
            <span>{showForm ? "Cancel" : "Post Free Item"}</span>
          </button>
        </div>

        {showForm && (
          <div className="max-w-3xl mx-auto mb-16 bg-white p-8 rounded-xl shadow-lg border border-green-100">
            <h4 className="text-gray-900 mb-6">Post an Item for Free</h4>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="title" className="block text-gray-700 mb-2">
                    Item Title *
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Wooden Dining Table"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="category" className="block text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select category</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Appliances">Appliances</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Sports">Sports & Outdoors</option>
                    <option value="Books">Books & Media</option>
                    <option value="Toys">Toys & Games</option>
                    <option value="Kitchen">Kitchen & Dining</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="description" className="block text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the item's condition, features, and any details potential recipients should know..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <label htmlFor="condition" className="block text-gray-700 mb-2">
                    Condition *
                  </label>
                  <select
                    id="condition"
                    name="condition"
                    required
                    value={formData.condition}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select condition</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="location" className="block text-gray-700 mb-2">
                    Pickup Location *
                  </label>
                  <select
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select zone</option>
                    <option value="North Zone">North Zone</option>
                    <option value="South Zone">South Zone</option>
                    <option value="East Zone">East Zone</option>
                    <option value="West Zone">West Zone</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="postedBy" className="block text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    id="postedBy"
                    name="postedBy"
                    type="text"
                    required
                    value={formData.postedBy}
                    onChange={handleChange}
                    placeholder="First name or initials"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="image" className="block text-gray-700 mb-2">
                  Upload Photo *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition">
                  <input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <label htmlFor="image" className="cursor-pointer">
                    {imagePreview ? (
                      <div className="space-y-4">
                        <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                        <p className="text-green-600">Click to change image</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-gray-700">Click to upload image</p>
                          <p className="text-gray-500">PNG, JPG up to 5MB</p>
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-gray-700">
                  <strong>Guidelines:</strong> Only post items that are working and in good condition. Include clear photos and honest descriptions. Be ready to arrange pickup with interested parties.
                </p>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Post Item for Free
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100">
              <div className="relative h-48">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 px-3 py-1 bg-green-600 text-white rounded-full">
                  Free
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h5 className="text-gray-900">{item.title}</h5>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                    {item.condition}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-green-600" />
                    <span className="text-sm">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="w-4 h-4 text-green-600" />
                    <span className="text-sm">{item.postedBy}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{item.postedDate}</span>
                  </div>
                </div>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  Contact for Pickup
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-8 rounded-xl border border-gray-200">
          <h4 className="text-gray-900 mb-6 text-center">How It Works</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h5 className="text-gray-900 mb-2">Post Your Item</h5>
              <p className="text-gray-600">Upload photos and details of items you want to give away for free.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h5 className="text-gray-900 mb-2">Connect with Others</h5>
              <p className="text-gray-600">Interested community members will reach out to arrange pickup.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h5 className="text-gray-900 mb-2">Reduce Waste</h5>
              <p className="text-gray-600">Help the environment by keeping usable items out of landfills.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
