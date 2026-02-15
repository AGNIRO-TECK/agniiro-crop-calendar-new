"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Bot, ArrowLeft, Leaf, Droplets, Sun, Thermometer } from "lucide-react";
import Link from "next/link";

const SAMPLE_ADVICE = [
  { type: "planting", icon: Leaf, text: "The ideal planting season for maize in Central Uganda is March-April when rains begin." },
  { type: "water", icon: Droplets, text: "Your crops need about 50mm of water per week during the dry season." },
  { type: "weather", icon: Sun, text: "Expected rainfall this month: 120mm. Consider drainage for excess water." },
  { type: "temperature", icon: Thermometer, text: "Current soil temperature (25°C) is optimal for bean germination." },
];

export default function AIAdvisorPage() {
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setQuestion("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Bot className="h-8 w-8" />
          AI Planting Advisor
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Ask the AI Advisor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  placeholder="Ask about planting, watering, crops..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                />
                <Button onClick={handleAsk} disabled={isLoading}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              {isLoading && (
                <div className="mt-4 text-center text-muted-foreground">
                  <Bot className="h-6 w-6 mx-auto animate-pulse" />
                  <p className="text-sm mt-2">Thinking...</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sample Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                "When should I plant maize in Uganda?",
                "How much water do my crops need?",
                "What crops are best for my region?",
                "How do I treat yellowing leaves?",
              ].map((q, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-3"
                  onClick={() => setQuestion(q)}
                >
                  <MessageCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                  {q}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Smart Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {SAMPLE_ADVICE.map((advice, i) => (
                <div key={i} className="flex gap-3 p-3 border rounded-lg">
                  <advice.icon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm">{advice.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Weather-Based Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <Sun className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                  <p className="text-2xl font-bold">28°C</p>
                  <p className="text-sm text-muted-foreground">Temperature</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Droplets className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-2xl font-bold">120mm</p>
                  <p className="text-sm text-muted-foreground">Rainfall</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
