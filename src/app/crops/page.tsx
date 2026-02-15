"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Sprout, Edit, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";

const CROPS = [
  { id: "1", name: "Maize", variety: "Hybrid", plantingDate: "March 15, 2026", harvestDate: "July 20, 2026", region: "Central", status: "growing", progress: 65 },
  { id: "2", name: "Cassava", variety: "Local", plantingDate: "April 1, 2026", harvestDate: "December 15, 2026", region: "Eastern", status: "growing", progress: 30 },
  { id: "3", name: "Beans", variety: "NABE 15", plantingDate: "February 20, 2026", harvestDate: "May 25, 2026", region: "Western", status: "harvested", progress: 100 },
  { id: "4", name: "Coffee", variety: "Arabica", plantingDate: "May 10, 2026", harvestDate: "November 15, 2026", region: "Central", status: "growing", progress: 45 },
  { id: "5", name: "Banana", variety: "Gros Michel", plantingDate: "January 5, 2026", harvestDate: "December 30, 2026", region: "Mbarara", status: "growing", progress: 80 },
];

export default function CropsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">My Crops</h1>
        </div>
        <Link href="/add-crop">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Crop
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CROPS.map(crop => (
          <Card key={crop.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Sprout className="h-5 w-5 text-green-500" />
                  {crop.name}
                </CardTitle>
                <span className={`text-xs px-2 py-1 rounded ${
                  crop.status === "growing" ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300" : "bg-yellow-100 dark:bg-yellow-900"
                }`}>
                  {crop.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{crop.variety} • {crop.region}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Planted:</span>
                  <span>{crop.plantingDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Harvest:</span>
                  <span>{crop.harvestDate}</span>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span>{crop.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 transition-all"
                      style={{ width: `${crop.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
