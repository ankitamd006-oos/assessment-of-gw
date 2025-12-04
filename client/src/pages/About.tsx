import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Mail } from "lucide-react";

export default function About() {
  return (
    <div className="container mx-auto px-6 py-12 flex flex-col items-center text-center space-y-8">
      <div className="max-w-2xl space-y-6">
        <h1 className="text-4xl font-serif font-bold">About the Project</h1>
        <p className="text-xl text-muted-foreground">
          The Kolar District Water Quality Dashboard is a comprehensive tool designed to help 
          policymakers, farmers, and researchers understand groundwater dynamics in the region.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl text-left">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <h3 className="font-bold text-lg">Project Goals</h3>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>Monitor spatiotemporal changes in groundwater quality.</li>
              <li>Identify hotspots of contamination (Nitrate, Fluoride, Salinity).</li>
              <li>Provide actionable crop suitability recommendations.</li>
              <li>Support sustainable water resource management planning.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <h3 className="font-bold text-lg">Data Sources</h3>
            <p className="text-muted-foreground">
              Data derived from field surveys and laboratory analysis conducted by the 
              Department of Environmental Science, [University Name], in collaboration with 
              local administrative bodies.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="pt-8 border-t w-full max-w-xl">
        <h3 className="font-bold mb-4">Contact & Support</h3>
        <div className="flex justify-center gap-4">
          <Button variant="outline">
            <Mail className="w-4 h-4 mr-2" /> Contact Research Team
          </Button>
          <Button variant="outline">
            <Github className="w-4 h-4 mr-2" /> View Source
          </Button>
        </div>
      </div>
    </div>
  );
}
