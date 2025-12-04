import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Map as MapIcon, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import generatedImage from '@assets/generated_images/clean_water_infographic_background.png';
import { data2024 } from "@/lib/mockData";

export default function Home() {
  // Calculate some summary stats
  const totalStations = data2024.features.length;
  const excellent = data2024.features.filter(f => f.properties.iwqi_category === "Excellent").length;
  const poor = data2024.features.filter(f => ["Poor", "Unsuitable"].includes(f.properties.iwqi_category)).length;

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full overflow-hidden bg-slate-900 text-white flex items-center">
        <div 
          className="absolute inset-0 z-0 opacity-40"
          style={{ 
            backgroundImage: `url(${generatedImage})`, 
            backgroundSize: 'cover', 
            backgroundPosition: 'center' 
          }}
        />
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <div className="max-w-2xl space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-medium backdrop-blur-sm">
              Kolar District Analysis 2020-2024
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight">
              Groundwater Quality Monitoring System
            </h1>
            <p className="text-lg text-gray-300 max-w-xl">
              Comprehensive spatial and temporal analysis of the Integrated Water Quality Index (IWQI) for sustainable agricultural planning.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/map">
                <Button size="lg" className="font-semibold">
                  Explore Interactive Map
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 text-white">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="container mx-auto px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-xl border-none bg-white/95 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription>Total Stations Monitored</CardDescription>
              <CardTitle className="text-4xl font-bold text-primary">{totalStations}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Across Kolar District (2024)</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-xl border-none bg-white/95 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription>Potable/Excellent Quality</CardDescription>
              <CardTitle className="text-4xl font-bold text-emerald-600">{excellent}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Stations with IWQI &lt; 25</span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-xl border-none bg-white/95 backdrop-blur">
            <CardHeader className="pb-2">
              <CardDescription>Critical Attention Needed</CardDescription>
              <CardTitle className="text-4xl font-bold text-orange-600">{poor}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <span>Stations rated Poor/Unsuitable</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="container mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold font-serif mb-8 text-center">Analysis Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/map">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MapIcon className="w-6 h-6" />
                </div>
                <CardTitle>Interactive Map</CardTitle>
                <CardDescription>
                  Visualize IWQI distribution with year-wise layers and clustering.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm font-medium text-blue-600 group-hover:underline flex items-center">
                  Open Map <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </CardContent>
            </Card>
          </Link>

          <Link href="/comparison">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <CardTitle>Year Comparison</CardTitle>
                <CardDescription>
                  Compare 2020 vs 2024 water quality changes side-by-side.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm font-medium text-purple-600 group-hover:underline flex items-center">
                  Compare Years <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </CardContent>
            </Card>
          </Link>

          <Link href="/crops">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-green-100 text-green-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <CardTitle>Crop Suitability</CardTitle>
                <CardDescription>
                  AI-driven crop recommendations based on local water parameters.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm font-medium text-green-600 group-hover:underline flex items-center">
                  View Recommendations <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </CardContent>
            </Card>
          </Link>

          <Link href="/management">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <CardTitle>Management</CardTitle>
                <CardDescription>
                  Strategies for water resource management and quality improvement.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm font-medium text-orange-600 group-hover:underline flex items-center">
                  View Strategies <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
