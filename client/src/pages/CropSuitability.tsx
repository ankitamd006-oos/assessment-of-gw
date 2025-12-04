import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets, Sprout, AlertCircle } from "lucide-react";
import { IWQI_CLASSES } from "@/lib/types";

const CROP_DATA = [
  {
    category: "Excellent",
    range: "0-25",
    color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    crops: [
      "Rice", "Sugarcane", "Banana", "Paddy", 
      "Leafy vegetables (spinach, lettuce)", 
      "Citrus (orange, sweet lime)"
    ],
    icon: Droplets
  },
  {
    category: "Good",
    range: "25-40",
    color: "bg-lime-100 text-lime-800 border-lime-200",
    crops: [
      "Maize", "Cotton", "Groundnut", "Soybean", 
      "Tomato", "Potato", "Chilli"
    ],
    icon: Sprout
  },
  {
    category: "Moderate",
    range: "40-60",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    crops: [
      "Millets (ragi, jowar)", "Pearl millet", 
      "Sesame", "Sunflower", "Lentils (dal)", "Sorghum"
    ],
    icon: Sprout
  },
  {
    category: "Poor",
    range: "60-80",
    color: "bg-orange-100 text-orange-800 border-orange-200",
    crops: [
      "Bajra (pearl millet)", "Guar", "Cowpea", 
      "Castor", "Fodder crops (tolerant varieties)"
    ],
    icon: AlertCircle
  },
  {
    category: "Unsuitable",
    range: "80-100",
    color: "bg-red-100 text-red-800 border-red-200",
    crops: [
      "Not recommended for irrigation",
      "Advise blending or treatment",
      "Non-food industrial crops"
    ],
    icon: AlertCircle
  }
];

export default function CropSuitability() {
  return (
    <div className="container mx-auto px-6 py-8 space-y-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-serif font-bold mb-4">Crop Suitability Guide</h1>
        <p className="text-muted-foreground text-lg">
          Recommendations based on Integrated Water Quality Index (IWQI) categories. 
          Farmers are advised to test soil quality in conjunction with water analysis for optimal results.
        </p>
      </div>

      <div className="grid gap-6">
        {CROP_DATA.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.category} className="overflow-hidden">
              <div className={`h-2 w-full ${item.color.replace("text", "bg").split(" ")[0]}`} />
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle>{item.category}</CardTitle>
                      <CardDescription>IWQI Range: {item.range}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider text-muted-foreground">Recommended Crops</h4>
                <div className="flex flex-wrap gap-2">
                  {item.crops.map((crop) => (
                    <Badge 
                      key={crop} 
                      variant="secondary" 
                      className="text-base py-1 px-3 font-normal"
                    >
                      {crop}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
