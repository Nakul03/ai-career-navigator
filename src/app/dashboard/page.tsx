"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";
import Link from "next/link";
import {
  Target,
  BookOpen,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Award,
  Users,
} from "lucide-react";

interface DashboardStats {
  careerRecommendations: number;
  learningPaths: number;
  chatMessages: number;
  profileComplete: boolean;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch dashboard stats
        const token = localStorage.getItem("bearer_token");
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [recommendationsRes, pathsRes, chatRes, profileRes] = await Promise.all([
          fetch("/api/career-recommendations", { headers }),
          fetch("/api/learning-paths", { headers }),
          fetch("/api/chat-history", { headers }),
          fetch("/api/profiles", { headers }),
        ]);

        const recommendations = await recommendationsRes.json();
        const paths = await pathsRes.json();
        const chat = await chatRes.json();
        const profiles = await profileRes.json();

        setStats({
          careerRecommendations: Array.isArray(recommendations) ? recommendations.length : 0,
          learningPaths: Array.isArray(paths) ? paths.length : 0,
          chatMessages: Array.isArray(chat) ? chat.length : 0,
          profileComplete: Array.isArray(profiles) && profiles.length > 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        setStats({
          careerRecommendations: 0,
          learningPaths: 0,
          chatMessages: 0,
          profileComplete: false,
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    );
  }

  const firstName = session?.user.name?.split(" ")[0] || "there";

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Welcome back, {firstName}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's your career development progress at a glance
        </p>
      </div>

      {/* Profile Completion Alert */}
      {!stats?.profileComplete && (
        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Sparkles className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-semibold">Complete Your Profile</h3>
                <p className="text-sm text-muted-foreground">
                  Get personalized career recommendations by completing your profile
                </p>
              </div>
            </div>
            <Link href="/dashboard/profile">
              <Button>
                Complete Profile <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Career Paths</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.careerRecommendations}</div>
            <p className="text-xs text-muted-foreground">AI recommendations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learning Paths</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.learningPaths}</div>
            <p className="text-xs text-muted-foreground">Active roadmaps</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chat Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.chatMessages}</div>
            <p className="text-xs text-muted-foreground">With AI mentor</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profile Status</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats?.profileComplete ? "Complete" : "Incomplete"}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats?.profileComplete ? "Ready to go!" : "Action needed"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/dashboard/career-guidance">
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Get Career Recommendations</CardTitle>
                <CardDescription>
                  Discover personalized career paths based on your profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Explore Careers <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/dashboard/learning-paths">
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Browse Learning Paths</CardTitle>
                <CardDescription>
                  Follow step-by-step roadmaps to reach your career goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  View Roadmaps <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/dashboard/chat">
              <CardHeader>
                <MessageSquare className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Chat with AI Mentor</CardTitle>
                <CardDescription>
                  Get instant career advice and guidance from your AI mentor
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Start Chatting <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}