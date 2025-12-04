import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StationFeature } from "@/lib/types";

interface StationChartsProps {
  stationId: string;
  data2020: StationFeature[];
  data2022: StationFeature[];
  data2024: StationFeature[];
}

export function StationTrends({ stationId, data2020, data2022, data2024 }: StationChartsProps) {
  const s2020 = data2020.find(s => s.properties.station_id === stationId);
  const s2022 = data2022.find(s => s.properties.station_id === stationId);
  const s2024 = data2024.find(s => s.properties.station_id === stationId);

  if (!s2020 || !s2022 || !s2024) return <div>Station data not found</div>;

  const trendData = [
    { year: '2020', iwqi: s2020.properties.iwqi },
    { year: '2022', iwqi: s2022.properties.iwqi },
    { year: '2024', iwqi: s2024.properties.iwqi },
  ];

  const currentProps = s2024.properties;
  // Normalized data for Radar chart (scaling some values to be visible together)
  const radarData = [
    { subject: 'pH', A: currentProps.pH * 10, fullMark: 100 }, // Scale pH to ~70-80
    { subject: 'SAR', A: currentProps.SAR * 5, fullMark: 100 }, // Scale SAR
    { subject: 'NO3', A: currentProps.NO3_mg_L, fullMark: 100 },
    { subject: 'Na', A: currentProps.Na_mg_L, fullMark: 200 },
    { subject: 'Cl', A: currentProps.Cl_mg_L / 5, fullMark: 100 },
    { subject: 'SO4', A: currentProps.SO4_mg_L / 4, fullMark: 100 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>IWQI Trend (2020-2024)</CardTitle>
          <CardDescription>Water Quality Index progression over time</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="iwqi" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                activeDot={{ r: 8 }} 
                name="IWQI Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Parameter Profile (2024)</CardTitle>
          <CardDescription>Key chemical parameters normalized view</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar
                name={currentProps.location_name}
                dataKey="A"
                stroke="hsl(var(--chart-1))"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.6}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
