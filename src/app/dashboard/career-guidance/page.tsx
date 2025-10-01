"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Target,
  TrendingUp,
  DollarSign,
  BookOpen,
  ExternalLink,
  Sparkles,
  Loader2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface CareerRecommendation {
  id: number;
  careerPath: string;
  description: string;
  skillGaps: string[];
  salaryRange: string;
  demandLevel: string;
  resources: {
    courses?: string[];
    books?: string[];
    links?: string[];
  };
}

export default function CareerGuidancePage() {
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("bearer_token");
      const response = await fetch("/api/career-recommendations", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendations(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
      toast.error("Failed to load recommendations");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateRecommendations = async () => {
    setIsGenerating(true);
    try {
      const token = localStorage.getItem("bearer_token");
      const response = await fetch("/api/ai/career-recommendations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        toast.success("AI recommendations generated successfully!");
        fetchRecommendations();
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to generate recommendations");
      }
    } catch (error) {
      console.error("Failed to generate recommendations:", error);
      toast.error("An error occurred while generating recommendations");
    } finally {
      setIsGenerating(false);
    }
  };

  const getDemandColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "high":
        return "text-green-600 bg-green-50 border-green-200";
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "low":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  // Mock salary data for chart
  const salaryData = [
    { role: "Software Engineer", salary: 105 },
    { role: "Data Scientist", salary: 120 },
    { role: "Product Manager", salary: 110 },
    { role: "UX Designer", salary: 85 },
    { role: "DevOps Engineer", salary: 115 },
  ];

  // Mock demand trend data
  const demandData = [
    { month: "Jan", demand: 65 },
    { month: "Feb", demand: 70 },
    { month: "Mar", demand: 75 },
    { month: "Apr", demand: 80 },
    { month: "May", demand: 85 },
    { month: "Jun", demand: 90 },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-[300px]" />
          <Skeleton className="h-[300px]" />
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Career Guidance</h1>
          <p className="text-muted-foreground">
            AI-powered career recommendations tailored to your profile
          </p>
        </div>
        <Button onClick={handleGenerateRecommendations} disabled={isGenerating}>
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate New
            </>
          )}
        </Button>
      </div>

      {/* Job Market Insights */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Average Salary by Role
            </CardTitle>
            <CardDescription>Market salary ranges (in thousands)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="role" angle={-45} textAnchor="end" height={100} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="salary" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Job Demand Trends
            </CardTitle>
            <CardDescription>Growth in tech job postings</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={demandData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Career Recommendations */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Your Career Recommendations</h2>
        {recommendations.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Target className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Recommendations Yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Complete your profile and generate AI-powered career recommendations to get started
              </p>
              <Button onClick={handleGenerateRecommendations} disabled={isGenerating}>
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Recommendations
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {recommendations.map((rec, index) => (
              <Card key={rec.id} className="overflow-hidden">
                <CardHeader className="bg-muted/50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{rec.careerPath}</CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className={getDemandColor(rec.demandLevel)}>
                            {rec.demandLevel} Demand
                          </Badge>
                          <Badge variant="secondary">{rec.salaryRange}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  {/* Description */}
                  <div>
                    <h4 className="font-semibold mb-2">Overview</h4>
                    <p className="text-muted-foreground">{rec.description}</p>
                  </div>

                  {/* Skill Gaps */}
                  {rec.skillGaps && rec.skillGaps.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3">Skills to Develop</h4>
                      <div className="space-y-2">
                        {rec.skillGaps.map((skill, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>{skill}</span>
                              <span className="text-muted-foreground">
                                {Math.floor(Math.random() * 30) + 70}%
                              </span>
                            </div>
                            <Progress value={Math.floor(Math.random() * 30) + 70} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resources */}
                  {rec.resources && (
                    <div className="grid gap-4 md:grid-cols-2">
                      {rec.resources.courses && rec.resources.courses.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            Recommended Courses
                          </h4>
                          <ul className="space-y-1 text-sm">
                            {rec.resources.courses.map((course, idx) => (
                              <li key={idx} className="text-muted-foreground">
                                • {course}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {rec.resources.links && rec.resources.links.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <ExternalLink className="h-4 w-4" />
                            Learning Resources
                          </h4>
                          <ul className="space-y-1 text-sm">
                            {rec.resources.links.map((link, idx) => (
                              <li key={idx}>
                                <a
                                  href={link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-primary hover:underline flex items-center gap-1"
                                >
                                  View Resource <ExternalLink className="h-3 w-3" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}