import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const STRATEGIES = [
  "Regular monitoring (quarterly in hotspots)",
  "Blending poor/good water before irrigation",
  "Gypsum & soil amendments for sodicity",
  "Salt-tolerant crop varieties",
  "Crop rotation & deep-rooted species",
  "Drip/sprinkler irrigation",
  "Rainwater harvesting & percolation/recharge pits",
  "Managed aquifer recharge in monsoon",
  "Protect recharge zones from contamination",
  "Constructed wetlands / phytoremediation for nitrates",
  "Farmer training & IWQI advisory services"
];

export default function Management() {
  return (
    <div className="container mx-auto px-6 py-8 space-y-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-serif font-bold mb-4">Water Resources Management</h1>
        <p className="text-muted-foreground text-lg">
          Strategic interventions and best practices for sustainable groundwater management in the Kolar district.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="md:col-span-2 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary">Key Interventions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {STRATEGIES.map((strategy, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base">{strategy}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Artificial Recharge</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              Given the semi-arid nature of Kolar, managed aquifer recharge is critical. 
              Implementation of percolation pits and check dams has shown positive correlation with improved water quality in pilot zones.
            </p>
            <div className="h-40 bg-muted rounded-lg flex items-center justify-center text-xs">
              [Diagram Placeholder: Aquifer Recharge Structure]
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Salinity Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              For areas with High SAR, gypsum application is recommended. 
              Mixing high-salinity groundwater with rainwater harvested in farm ponds can reduce effective salinity levels for irrigation.
            </p>
            <div className="h-40 bg-muted rounded-lg flex items-center justify-center text-xs">
              [Diagram Placeholder: Blending System]
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
