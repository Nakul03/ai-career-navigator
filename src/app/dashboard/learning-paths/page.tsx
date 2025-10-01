"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Circle,
  ExternalLink,
  Target,
  Sparkles,
} from "lucide-react";

interface LearningPath {
  id: number;
  careerPath: string;
  steps: {
    title: string;
    description: string;
    duration: string;
    resources: {
      books?: string[];
      courses?: string[];
      practiceProjects?: string[];
    };
  }[];
  createdAt: string;
}

export default function LearningPathsPage() {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchLearningPaths();
    loadCompletedSteps();
  }, []);

  const fetchLearningPaths = async () => {
    try {
      const token = localStorage.getItem("bearer_token");
      const response = await fetch("/api/learning-paths", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        const paths = Array.isArray(data) ? data : [];
        setLearningPaths(paths);
        if (paths.length > 0 && !selectedPath) {
          setSelectedPath(paths[0]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch learning paths:", error);
      toast.error("Failed to load learning paths");
    } finally {
      setIsLoading(false);
    }
  };

  const loadCompletedSteps = () => {
    const saved = localStorage.getItem("completedSteps");
    if (saved) {
      setCompletedSteps(new Set(JSON.parse(saved)));
    }
  };

  const toggleStepCompletion = (pathId: number, stepIndex: number) => {
    const key = `${pathId}-${stepIndex}`;
    const newCompleted = new Set(completedSteps);
    
    if (newCompleted.has(key)) {
      newCompleted.delete(key);
    } else {
      newCompleted.add(key);
    }
    
    setCompletedSteps(newCompleted);
    localStorage.setItem("completedSteps", JSON.stringify([...newCompleted]));
  };

  const getProgress = (path: LearningPath) => {
    const total = path.steps.length;
    const completed = path.steps.filter((_, idx) =>
      completedSteps.has(`${path.id}-${idx}`)
    ).length;
    return Math.round((completed / total) * 100);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-[400px]" />
          <Skeleton className="h-[400px] lg:col-span-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Learning Paths</h1>
        <p className="text-muted-foreground">
          Follow structured roadmaps to achieve your career goals
        </p>
      </div>

      {learningPaths.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Learning Paths Yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Complete your profile and get career recommendations to generate personalized learning paths
            </p>
            <Button>
              <Target className="mr-2 h-4 w-4" />
              Get Career Recommendations
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Learning Paths List */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Your Paths</h2>
            {learningPaths.map((path) => {
              const progress = getProgress(path);
              const isSelected = selectedPath?.id === path.id;
              
              return (
                <Card
                  key={path.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isSelected ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedPath(path)}
                >
                  <CardHeader>
                    <CardTitle className="text-lg">{path.careerPath}</CardTitle>
                    <CardDescription>
                      {path.steps.length} steps
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{progress}%</span>
                      </div>
                      <Progress value={progress} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Selected Path Details */}
          <div className="lg:col-span-2">
            {selectedPath && (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl mb-2">
                        {selectedPath.careerPath}
                      </CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {selectedPath.steps.length} Steps
                        </span>
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="h-4 w-4" />
                          {selectedPath.steps.filter((_, idx) =>
                            completedSteps.has(`${selectedPath.id}-${idx}`)
                          ).length} Completed
                        </span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-lg px-3 py-1">
                      {getProgress(selectedPath)}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {selectedPath.steps.map((step, idx) => {
                      const isCompleted = completedSteps.has(`${selectedPath.id}-${idx}`);
                      
                      return (
                        <AccordionItem key={idx} value={`step-${idx}`}>
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center gap-3 text-left">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleStepCompletion(selectedPath.id, idx);
                                }}
                                className="flex-shrink-0"
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="h-6 w-6 text-primary" />
                                ) : (
                                  <Circle className="h-6 w-6 text-muted-foreground" />
                                )}
                              </button>
                              <div className="flex-1">
                                <h4 className={`font-semibold ${isCompleted ? "line-through text-muted-foreground" : ""}`}>
                                  {step.title}
                                </h4>
                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                  <Clock className="h-3 w-3" />
                                  {step.duration}
                                </p>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-4 pl-9 pt-2">
                              <p className="text-muted-foreground">{step.description}</p>

                              {/* Resources */}
                              <div className="space-y-3">
                                {step.resources.courses && step.resources.courses.length > 0 && (
                                  <div>
                                    <h5 className="font-medium mb-2 flex items-center gap-2">
                                      <Sparkles className="h-4 w-4 text-primary" />
                                      Recommended Courses
                                    </h5>
                                    <ul className="space-y-1 text-sm">
                                      {step.resources.courses.map((course, cidx) => (
                                        <li key={cidx} className="text-muted-foreground">
                                          • {course}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {step.resources.books && step.resources.books.length > 0 && (
                                  <div>
                                    <h5 className="font-medium mb-2 flex items-center gap-2">
                                      <BookOpen className="h-4 w-4 text-primary" />
                                      Books
                                    </h5>
                                    <ul className="space-y-1 text-sm">
                                      {step.resources.books.map((book, bidx) => (
                                        <li key={bidx} className="text-muted-foreground">
                                          • {book}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {step.resources.practiceProjects && step.resources.practiceProjects.length > 0 && (
                                  <div>
                                    <h5 className="font-medium mb-2 flex items-center gap-2">
                                      <Target className="h-4 w-4 text-primary" />
                                      Practice Projects
                                    </h5>
                                    <ul className="space-y-1 text-sm">
                                      {step.resources.practiceProjects.map((project, pidx) => (
                                        <li key={pidx} className="text-muted-foreground">
                                          • {project}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}