import { useState } from "react";
import { useLocation } from "wouter";
import { data2020, data2022, data2024 } from "@/lib/mockData";
import { StationTrends } from "@/components/charts/StationCharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Trends() {
  const [location] = useLocation();
  // Extract station from URL query param if present (simple parsing)
  const queryParams = new URLSearchParams(window.location.search);
  const initialStation = queryParams.get("station") || data2024.features[0].properties.station_id;
  
  const [selectedStationId, setSelectedStationId] = useState(initialStation);

  const stationList = data2024.features.map(f => ({
    id: f.properties.station_id,
    name: f.properties.location_name
  }));

  const selectedStation = data2024.features.find(f => f.properties.station_id === selectedStationId);

  return (
    <div className="container mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Trend Analysis</h1>
          <p className="text-muted-foreground">Detailed station-wise temporal analysis</p>
        </div>
        <div className="w-full md:w-[300px]">
          <Select value={selectedStationId} onValueChange={setSelectedStationId}>
            <SelectTrigger>
              <SelectValue placeholder="Select Station" />
            </SelectTrigger>
            <SelectContent>
              {stationList.map(s => (
                <SelectItem key={s.id} value={s.id}>{s.name} ({s.id})</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedStation && (
        <>
          <StationTrends 
            stationId={selectedStationId}
            data2020={data2020.features}
            data2022={data2022.features}
            data2024={data2024.features}
          />

          <Card>
            <CardHeader>
              <CardTitle>Detailed Parameters (2024)</CardTitle>
              <CardDescription>Chemical composition for {selectedStation.properties.location_name}</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Parameter</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Standard Limit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">pH</TableCell>
                    <TableCell>{selectedStation.properties.pH}</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>6.5 - 8.5</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Electrical Conductivity (EC)</TableCell>
                    <TableCell>{selectedStation.properties.EC_uS_cm}</TableCell>
                    <TableCell>µS/cm</TableCell>
                    <TableCell>&lt; 2000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">TDS</TableCell>
                    <TableCell>{selectedStation.properties.TDS_mg_L}</TableCell>
                    <TableCell>mg/L</TableCell>
                    <TableCell>&lt; 500</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Nitrate (NO3)</TableCell>
                    <TableCell>{selectedStation.properties.NO3_mg_L}</TableCell>
                    <TableCell>mg/L</TableCell>
                    <TableCell>&lt; 45</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Chloride (Cl)</TableCell>
                    <TableCell>{selectedStation.properties.Cl_mg_L}</TableCell>
                    <TableCell>mg/L</TableCell>
                    <TableCell>&lt; 250</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">SAR</TableCell>
                    <TableCell>{selectedStation.properties.SAR}</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>&lt; 10</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
