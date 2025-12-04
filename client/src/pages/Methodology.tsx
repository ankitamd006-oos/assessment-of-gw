import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Methodology() {
  return (
    <div className="container mx-auto px-6 py-8 space-y-8">
      <h1 className="text-3xl font-serif font-bold mb-4">Methodology</h1>
      
      <div className="prose prose-gray max-w-none">
        <p className="text-lg text-muted-foreground">
          The Integrated Water Quality Index (IWQI) was calculated using standard physicochemical parameters 
          monitored across {20} sampling stations in Kolar District.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="space-y-4">
            <h3 className="font-bold text-xl">1. Sampling</h3>
            <p className="text-sm text-muted-foreground">
              Groundwater samples were collected during pre-monsoon and post-monsoon seasons for years 2020, 2022, and 2024.
              Standard APHA protocols were followed for collection and preservation.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-xl">2. Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Samples were analyzed for 12 key parameters including pH, EC, TDS, Total Hardness, 
              Major Cations (Ca, Mg, Na, K) and Major Anions (Cl, HCO3, SO4, NO3).
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-xl">3. WQI Calculation</h3>
            <p className="text-sm text-muted-foreground">
              The weighted arithmetic index method was used. Weights were assigned to each parameter 
              based on their perceived effects on primary health and irrigation suitability.
            </p>
          </div>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Parameter Weights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-muted rounded">pH: 4</div>
              <div className="p-3 bg-muted rounded">TDS: 5</div>
              <div className="p-3 bg-muted rounded">Nitrate: 5</div>
              <div className="p-3 bg-muted rounded">Chloride: 3</div>
              <div className="p-3 bg-muted rounded">Sulfate: 4</div>
              <div className="p-3 bg-muted rounded">Sodium: 4</div>
              <div className="p-3 bg-muted rounded">Fluoride: 5</div>
              <div className="p-3 bg-muted rounded">Iron: 4</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
