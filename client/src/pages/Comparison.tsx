import { useState } from "react";
import MapComponent from "@/components/map/MapComponent";
import { data2020, data2024 } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Comparison() {
  const [leftYear, setLeftYear] = useState("2020");
  const [rightYear, setRightYear] = useState("2024");

  const getData = (y: string) => {
    if (y === "2020") return data2020;
    return data2024; // Default to 2024 for simplified logic in mockup
  };

  return (
    <div className="h-[calc(100vh-4rem)] md:h-screen flex flex-col">
      <div className="p-4 bg-background border-b flex justify-between items-center z-10">
        <h1 className="text-2xl font-serif font-bold">Temporal Comparison</h1>
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Left Map:</span>
            <Select value={leftYear} onValueChange={setLeftYear}>
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2020">2020</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Right Map:</span>
            <Select value={rightYear} onValueChange={setRightYear}>
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2020">2020</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 relative">
        <div className="border-r relative">
          <div className="absolute top-4 left-4 z-[400] bg-white/90 px-3 py-1 rounded font-bold shadow">
            {leftYear}
          </div>
          <MapComponent 
            data2020={data2020} 
            data2022={data2020} 
            data2024={getData(leftYear) === data2020 ? data2020 : data2024}
            selectedYear={parseInt(leftYear)}
          />
        </div>
        <div className="relative">
          <div className="absolute top-4 left-4 z-[400] bg-white/90 px-3 py-1 rounded font-bold shadow">
            {rightYear}
          </div>
          <MapComponent 
            data2020={data2020} 
            data2022={data2020} 
            data2024={getData(rightYear) === data2020 ? data2020 : data2024}
            selectedYear={parseInt(rightYear)}
          />
        </div>
      </div>
    </div>
  );
}
