import GridBackgroundDemo from "@/components/ui/grid-background-demo";
import { GridBackground } from "@/components/ui/grid-background";

export default function DemoPage() {
  return (
    <div className="min-h-screen">
      <div className="space-y-8 p-8">
        <h1 className="text-4xl font-bold text-center mb-8">Grid Background Demo</h1>
        
        {/* Demo 1: Original GridBackgroundDemo */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Original Demo Component</h2>
          <GridBackgroundDemo />
        </div>

        {/* Demo 2: Small Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Small Grid Background</h2>
          <GridBackground size="small" className="h-64 rounded-lg border">
            <div className="flex items-center justify-center h-full">
              <p className="text-lg font-medium">Small Grid Pattern</p>
            </div>
          </GridBackground>
        </div>

        {/* Demo 3: Medium Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Medium Grid Background</h2>
          <GridBackground size="medium" className="h-64 rounded-lg border">
            <div className="flex items-center justify-center h-full">
              <p className="text-lg font-medium">Medium Grid Pattern</p>
            </div>
          </GridBackground>
        </div>

        {/* Demo 4: Large Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Large Grid Background</h2>
          <GridBackground size="large" className="h-64 rounded-lg border">
            <div className="flex items-center justify-center h-full">
              <p className="text-lg font-medium">Large Grid Pattern</p>
            </div>
          </GridBackground>
        </div>

        {/* Demo 5: Without Radial Gradient */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Grid Without Radial Gradient</h2>
          <GridBackground size="medium" showRadialGradient={false} className="h-64 rounded-lg border">
            <div className="flex items-center justify-center h-full">
              <p className="text-lg font-medium">No Radial Gradient</p>
            </div>
          </GridBackground>
        </div>
      </div>
    </div>
  );
}
