"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";

const REGIONS = ["Central", "Eastern", "Western", "Northern", "Southern"];

export default function AddCropPage() {
  const [cropName, setCropName] = useState("");
  const [plantingMonth, setPlantingMonth] = useState("");
  const [harvestMonth, setHarvestMonth] = useState("");
  const [region, setRegion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Crop "${cropName}" added successfully!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Calendar
        </Button>
      </Link>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Add New Crop</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="cropName">Crop Name</Label>
              <Input
                id="cropName"
                placeholder="e.g., Maize, Cassava, Beans"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="plantingMonth">Planting Month</Label>
                <select
                  id="plantingMonth"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={plantingMonth}
                  onChange={(e) => setPlantingMonth(e.target.value)}
                  required
                >
                  <option value="">Select month</option>
                  {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="harvestMonth">Harvest Month</Label>
                <select
                  id="harvestMonth"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={harvestMonth}
                  onChange={(e) => setHarvestMonth(e.target.value)}
                  required
                >
                  <option value="">Select month</option>
                  {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <Label htmlFor="region">Region</Label>
              <select
                id="region"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                required
              >
                <option value="">Select region</option>
                {REGIONS.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Crop
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
