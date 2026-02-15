"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Sprout, CloudRain, BookOpen, ChevronLeft, ChevronRight, Calendar as CalendarIcon, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const REGIONS = [
  { name: "Central", districts: ["Kampala", "Wakiso", "Mukono"] },
  { name: "Eastern", districts: ["Jinja", "Mbale", "Tororo"] },
  { name: "Western", districts: ["Mbarara", "Fort Portal", "Kasese"] },
  { name: "Northern", districts: ["Gulu", "Lira", "Arua"] },
  { name: "Southern", districts: ["Mbarara", "Kabale", "Rukungiri"] },
];

const SAMPLE_CROPS = [
  { id: "1", name: "Maize", plantingMonth: 3, harvestMonth: 7, region: "Central", status: "growing" },
  { id: "2", name: "Cassava", plantingMonth: 4, harvestMonth: 12, region: "Eastern", status: "growing" },
  { id: "3", name: "Beans", plantingMonth: 2, harvestMonth: 5, region: "Western", status: "harvested" },
  { id: "4", name: "Coffee", plantingMonth: 5, harvestMonth: 11, region: "Central", status: "growing" },
  { id: "5", name: "Banana", plantingMonth: 1, harvestMonth: 12, region: "Mbarara", status: "growing" },
];

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedRegion, setSelectedRegion] = useState("Central");
  const { theme, setTheme } = useTheme();
  const [crops] = useState(SAMPLE_CROPS);

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const prevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const getCropsForDay = (day: number) => {
    return crops.filter(crop => crop.plantingMonth === currentMonth + 1 || crop.harvestMonth === currentMonth + 1);
  };

  const rainfallData = [
    { month: "Jan", mm: 50 }, { month: "Feb", mm: 75 },
    { month: "Mar", mm: 120 }, { month: "Apr", mm: 180 },
    { month: "May", mm: 200 }, { month: "Jun", mm: 150 },
    { month: "Jul", mm: 80 }, { month: "Aug", mm: 70 },
    { month: "Sep", mm: 100 }, { month: "Oct", mm: 130 },
    { month: "Nov", mm: 110 }, { month: "Dec", mm: 60 },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-2xl font-bold">
            {MONTHS[currentMonth]} {currentYear}
          </h2>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-3 py-2 rounded-md border bg-background"
          >
            {REGIONS.map(region => (
              <option key={region.name} value={region.name}>{region.name}</option>
            ))}
          </select>
          <Button variant="outline" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Crop Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                  <div key={day} className="text-center font-medium text-muted-foreground p-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="p-2 min-h-[80px]" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dayCrops = getCropsForDay(day);
                  return (
                    <div key={day} className="p-2 border rounded-md min-h-[80px] hover:bg-accent transition-colors">
                      <div className="font-medium">{day}</div>
                      {dayCrops.slice(0, 2).map(crop => (
                        <div key={crop.id} className="text-xs bg-green-100 dark:bg-green-900 px-1 py-0.5 rounded mt-1 truncate">
                          {crop.name}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CloudRain className="h-5 w-5" />
                Rainfall
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {rainfallData.slice(currentMonth, currentMonth + 3).map(data => (
                  <div key={data.month} className="flex items-center gap-2">
                    <span className="w-8 text-sm">{data.month}</span>
                    <div className="flex-1 h-4 bg-secondary rounded overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${(data.mm / 200) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">{data.mm}mm</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sprout className="h-5 w-5" />
                My Crops
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {crops.map(crop => (
                  <div key={crop.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <div className="font-medium">{crop.name}</div>
                      <div className="text-sm text-muted-foreground">{crop.region}</div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded ${
                      crop.status === "growing" ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300" : "bg-yellow-100 dark:bg-yellow-900"
                    }`}>
                      {crop.status}
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/crops">
                <Button variant="outline" className="w-full mt-4">
                  View All Crops
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/add-crop" className="block">
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Crop
                </Button>
              </Link>
              <Link href="/ai-advisor" className="block">
                <Button variant="outline" className="w-full">
                  Ask AI Advisor
                </Button>
              </Link>
              <Link href="/articles" className="block">
                <Button variant="outline" className="w-full">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Farming Articles
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
