import { Camera, Upload, Trash2, Leaf, Recycle, AlertCircle, CheckCircle, Info } from "lucide-react";
import { useState } from "react";

type WasteType = "Recyclable" | "Organic" | "Non-biodegradable" | null;

interface ClassificationResult {
  type: WasteType;
  confidence: number;
  binColor: string;
  description: string;
  examples: string[];
  disposalTips: string[];
}

const wasteCategories: Record<Exclude<WasteType, null>, ClassificationResult> = {
  Recyclable: {
    type: "Recyclable",
    confidence: 92,
    binColor: "Blue Bin",
    description: "Materials that can be processed and reused to create new products.",
    examples: ["Paper & Cardboard", "Plastic Bottles", "Glass Containers", "Metal Cans", "Aluminum Foil"],
    disposalTips: [
      "Clean and dry items before recycling",
      "Remove caps and lids from bottles",
      "Flatten cardboard boxes to save space",
      "No food contamination"
    ]
  },
  Organic: {
    type: "Organic",
    confidence: 95,
    binColor: "Green Bin",
    description: "Biodegradable waste from plant or animal sources that can be composted.",
    examples: ["Food Scraps", "Fruit & Vegetable Peels", "Yard Waste", "Coffee Grounds", "Eggshells"],
    disposalTips: [
      "Remove any packaging or stickers",
      "No meat or dairy in home composting",
      "Keep separate from recyclables",
      "Ideal for composting"
    ]
  },
  "Non-biodegradable": {
    type: "Non-biodegradable",
    confidence: 88,
    binColor: "Black/Gray Bin",
    description: "Waste that cannot be recycled or composted and must go to landfill.",
    examples: ["Plastic Bags", "Styrofoam", "Ceramics", "Diapers", "Mixed Materials"],
    disposalTips: [
      "Minimize this type of waste when possible",
      "Consider alternatives for future purchases",
      "Dispose of in regular waste bin",
      "Some items may require special disposal"
    ]
  }
};

export function WasteClassifier() {
  const [uploadedImage, setUploadedImage] = useState<string>("");
  const [isClassifying, setIsClassifying] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        classifyImage();
      };
      reader.readAsDataURL(file);
    }
  };

  const classifyImage = () => {
    setIsClassifying(true);
    setResult(null);

    // Simulate AI classification with random result
    setTimeout(() => {
      const types: Exclude<WasteType, null>[] = ["Recyclable", "Organic", "Non-biodegradable"];
      const randomType = types[Math.floor(Math.random() * types.length)];
      setResult(wasteCategories[randomType]);
      setIsClassifying(false);
    }, 2000);
  };

  const resetClassifier = () => {
    setUploadedImage("");
    setResult(null);
    setIsClassifying(false);
  };

  const getBinColorClass = (binColor: string) => {
    if (binColor.includes("Blue")) return "bg-blue-600";
    if (binColor.includes("Green")) return "bg-green-600";
    return "bg-gray-700";
  };

  const getIconForType = (type: WasteType) => {
    switch (type) {
      case "Recyclable":
        return <Recycle className="w-12 h-12 text-blue-600" />;
      case "Organic":
        return <Leaf className="w-12 h-12 text-green-600" />;
      case "Non-biodegradable":
        return <Trash2 className="w-12 h-12 text-gray-600" />;
      default:
        return null;
    }
  };

  return (
    <section id="classifier" className="py-20 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-green-600 mb-4">AI Waste Classifier</h2>
          <h3 className="text-gray-900 mb-6">
            Smart Sorting Made Easy
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Not sure which bin to use? Upload a photo of your waste item and our AI will classify it as Recyclable, Organic, or Non-biodegradable, helping you dispose of it correctly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Upload Section */}
          <div>
            <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">
              {!uploadedImage ? (
                <div>
                  <input
                    id="waste-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label htmlFor="waste-image" className="cursor-pointer">
                    <div className="space-y-6">
                      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <Camera className="w-12 h-12 text-green-600" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 mb-2">Upload Waste Image</h4>
                        <p className="text-gray-600 mb-4">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-gray-500">
                          PNG, JPG, or JPEG (Max 5MB)
                        </p>
                      </div>
                      <button
                        type="button"
                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition inline-flex items-center gap-2"
                      >
                        <Upload className="w-5 h-5" />
                        Choose Image
                      </button>
                    </div>
                  </label>
                </div>
              ) : (
                <div className="space-y-4">
                  <img
                    src={uploadedImage}
                    alt="Uploaded waste"
                    className="max-h-96 mx-auto rounded-lg"
                  />
                  {isClassifying && (
                    <div className="flex items-center justify-center gap-3 text-green-600">
                      <div className="w-6 h-6 border-3 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                      <span>Classifying waste...</span>
                    </div>
                  )}
                  <button
                    onClick={resetClassifier}
                    className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  >
                    Upload Another Image
                  </button>
                </div>
              )}
            </div>

            {/* Quick Guide */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="text-gray-900 mb-2">Tips for Best Results</h5>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Take a clear, well-lit photo</li>
                    <li>• Focus on a single item</li>
                    <li>• Avoid blurry or dark images</li>
                    <li>• Include the full item in frame</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Result Section */}
          <div>
            {result ? (
              <div className="bg-white rounded-xl border-2 border-green-200 p-8 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-gray-900 mb-2">Classification Complete!</h4>
                  <p className="text-gray-600">Confidence: {result.confidence}%</p>
                </div>

                <div className="space-y-6">
                  {/* Waste Type */}
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <div className="flex justify-center mb-3">
                      {getIconForType(result.type)}
                    </div>
                    <h5 className="text-gray-900 mb-1">{result.type}</h5>
                    <p className="text-gray-600 mb-4">{result.description}</p>
                    <div className={`inline-block px-6 py-3 ${getBinColorClass(result.binColor)} text-white rounded-lg`}>
                      Use: {result.binColor}
                    </div>
                  </div>

                  {/* Examples */}
                  <div>
                    <h5 className="text-gray-900 mb-3">Similar Items:</h5>
                    <div className="flex flex-wrap gap-2">
                      {result.examples.map((example, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Disposal Tips */}
                  <div>
                    <h5 className="text-gray-900 mb-3">Disposal Tips:</h5>
                    <ul className="space-y-2">
                      {result.disposalTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-600">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl border-2 border-gray-200 p-8 h-full flex items-center justify-center">
                <div className="text-center">
                  <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h5 className="text-gray-600">Upload an image to get started</h5>
                  <p className="text-gray-500 mt-2">
                    Our AI will analyze the waste and provide classification results
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bin Color Guide */}
        <div className="bg-gradient-to-br from-gray-50 to-green-50 rounded-xl p-8">
          <h4 className="text-gray-900 mb-8 text-center">Color-Coded Bin Guide</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Blue Bin */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Recycle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="text-gray-900">Blue Bin</h5>
                  <p className="text-gray-600">Recyclable</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Paper & Cardboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Plastic Bottles</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Glass & Metal Cans</span>
                </li>
              </ul>
            </div>

            {/* Green Bin */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-green-600">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="text-gray-900">Green Bin</h5>
                  <p className="text-gray-600">Organic</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Food Waste</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Yard Trimmings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Compostable Items</span>
                </li>
              </ul>
            </div>

            {/* Black/Gray Bin */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-gray-600">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center">
                  <Trash2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="text-gray-900">Black/Gray Bin</h5>
                  <p className="text-gray-600">Non-biodegradable</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-gray-600">✓</span>
                  <span>Plastic Bags</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-600">✓</span>
                  <span>Styrofoam</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-600">✓</span>
                  <span>Mixed Materials</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
