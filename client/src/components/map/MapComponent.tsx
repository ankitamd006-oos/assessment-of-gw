import { MapContainer, TileLayer, CircleMarker, Popup, LayersControl, LayerGroup, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { StationCollection, StationFeature, IWQI_CLASSES } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplet } from "lucide-react";
import { Link } from "wouter";

// Fix for default marker icon
import L from "leaflet";
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface MapComponentProps {
  data2020: StationCollection;
  data2022: StationCollection;
  data2024: StationCollection;
  selectedYear?: number;
  onYearChange?: (year: number) => void;
  height?: string;
}

function IWQILegend() {
  return (
    <div className="leaflet-bottom leaflet-right">
      <div className="leaflet-control leaflet-bar bg-white/90 backdrop-blur p-3 rounded-lg shadow-lg border text-xs">
        <h4 className="font-bold mb-2 text-sm">IWQI Classification</h4>
        <div className="space-y-1.5">
          {Object.entries(IWQI_CLASSES).map(([key, config]) => (
            <div key={key} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: config.color }}
              />
              <span className="font-medium">{key}</span>
              <span className="text-muted-foreground ml-auto">({config.min}-{config.max})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MapComponent({ 
  data2020, 
  data2022, 
  data2024, 
  selectedYear = 2024,
  onYearChange,
  height = "100%"
}: MapComponentProps) {
  
  const getDataForYear = (year: number) => {
    switch(year) {
      case 2020: return data2020;
      case 2022: return data2022;
      case 2024: return data2024;
      default: return data2024;
    }
  };

  const renderStation = (feature: StationFeature) => {
    const { iwqi_category, iwqi, station_id, location_name, year } = feature.properties;
    const color = IWQI_CLASSES[iwqi_category].color;

    return (
      <CircleMarker
        key={`${station_id}-${year}`}
        center={[feature.geometry.coordinates[1], feature.geometry.coordinates[0]]}
        pathOptions={{ 
          fillColor: color, 
          color: "white", 
          weight: 2, 
          opacity: 1, 
          fillOpacity: 0.8 
        }}
        radius={8}
      >
        <Tooltip direction="top" offset={[0, -10]} opacity={1}>
          <div className="font-bold">{location_name}</div>
          <div>IWQI: {iwqi} ({iwqi_category})</div>
        </Tooltip>

        <Popup className="min-w-[300px]">
          <div className="p-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-lg">{location_name}</h3>
              <Badge variant="outline" className="font-mono">{station_id}</Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-muted p-2 rounded">
                <div className="text-xs text-muted-foreground uppercase">Year</div>
                <div className="font-bold">{year}</div>
              </div>
              <div className="p-2 rounded" style={{ backgroundColor: `${color}20` }}>
                <div className="text-xs text-muted-foreground uppercase">IWQI</div>
                <div className="font-bold text-lg" style={{ color }}>{iwqi}</div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="text-sm font-medium">Key Parameters:</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                <div className="flex justify-between"><span>pH:</span> <b>{feature.properties.pH}</b></div>
                <div className="flex justify-between"><span>TDS:</span> <b>{feature.properties.TDS_mg_L}</b></div>
                <div className="flex justify-between"><span>Nitrate:</span> <b>{feature.properties.NO3_mg_L}</b></div>
                <div className="flex justify-between"><span>Chloride:</span> <b>{feature.properties.Cl_mg_L}</b></div>
              </div>
            </div>

            <div className="flex justify-end">
               <Link href={`/trends?station=${station_id}`}>
                 <Button size="sm" className="w-full">
                   View Trends & Crops <ArrowRight className="w-4 h-4 ml-2" />
                 </Button>
               </Link>
            </div>
          </div>
        </Popup>
      </CircleMarker>
    );
  };

  return (
    <div className="relative w-full isolate z-0" style={{ height }}>
      <MapContainer 
        center={[13.13, 78.13]} 
        zoom={11} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked={selectedYear === 2024} name="2024 Data">
            <LayerGroup>
              {data2024.features.map(renderStation)}
            </LayerGroup>
          </LayersControl.BaseLayer>
          
          <LayersControl.BaseLayer checked={selectedYear === 2022} name="2022 Data">
            <LayerGroup>
              {data2022.features.map(renderStation)}
            </LayerGroup>
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer checked={selectedYear === 2020} name="2020 Data">
            <LayerGroup>
              {data2020.features.map(renderStation)}
            </LayerGroup>
          </LayersControl.BaseLayer>
        </LayersControl>

        <IWQILegend />
      </MapContainer>

      {/* Floating Year Selector (Custom Control) */}
      {onYearChange && (
        <div className="absolute top-4 left-4 z-[400] bg-white/90 backdrop-blur p-2 rounded-lg shadow-lg border space-x-2">
           {[2020, 2022, 2024].map(year => (
             <Button 
               key={year}
               variant={selectedYear === year ? "default" : "outline"}
               size="sm"
               onClick={() => onYearChange(year)}
               className={selectedYear === year ? "bg-primary text-primary-foreground" : ""}
             >
               {year}
             </Button>
           ))}
        </div>
      )}
    </div>
  );
}
