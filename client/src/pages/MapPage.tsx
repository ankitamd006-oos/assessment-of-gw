import MapComponent from "@/components/map/MapComponent";
import { data2020, data2022, data2024 } from "@/lib/mockData";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function MapPage() {
  const [year, setYear] = useState(2024);

  return (
    <div className="h-[calc(100vh-4rem)] md:h-screen flex flex-col relative">
       <MapComponent 
         data2020={data2020}
         data2022={data2022}
         data2024={data2024}
         selectedYear={year}
         onYearChange={setYear}
       />
       
       <div className="absolute bottom-8 left-4 z-[400] hidden md:block max-w-sm">
         <Card className="bg-white/90 backdrop-blur shadow-lg">
           <CardContent className="p-4 text-sm">
             <h3 className="font-bold mb-2">About the Map</h3>
             <p className="text-muted-foreground">
               This interactive map displays the Integrated Water Quality Index (IWQI) for Kolar district. 
               Click on any station marker to view detailed parameters (pH, TDS, etc.) and crop suitability recommendations.
             </p>
           </CardContent>
         </Card>
       </div>
    </div>
  );
}
