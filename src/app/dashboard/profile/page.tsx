"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import { X, Plus, Upload, Save, Loader2 } from "lucide-react";

interface Profile {
  id?: number;
  userId: number;
  education?: string;
  skills?: string[];
  interests?: string[];
  experience?: string;
  resumeUrl?: string;
}

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    education: "",
    skills: [] as string[],
    interests: [] as string[],
    experience: "",
    resumeUrl: "",
  });
  
  const [skillInput, setSkillInput] = useState("");
  const [interestInput, setInterestInput] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("bearer_token");
      const response = await fetch("/api/profiles", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const profiles = await response.json();
        if (Array.isArray(profiles) && profiles.length > 0) {
          const userProfile = profiles[0];
          setProfile(userProfile);
          setFormData({
            education: userProfile.education || "",
            skills: userProfile.skills || [],
            interests: userProfile.interests || [],
            experience: userProfile.experience || "",
            resumeUrl: userProfile.resumeUrl || "",
          });
        }
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
  };

  const handleAddInterest = () => {
    if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
      setFormData({ ...formData, interests: [...formData.interests, interestInput.trim()] });
      setInterestInput("");
    }
  };

  const handleRemoveInterest = (interest: string) => {
    setFormData({ ...formData, interests: formData.interests.filter((i) => i !== interest) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const token = localStorage.getItem("bearer_token");
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      // Get user ID from the auth user table
      const usersResponse = await fetch("/api/users", { headers });
      const users = await usersResponse.json();
      
      // Find or create a mapping between auth user and our users table
      let userId: number;
      
      if (Array.isArray(users)) {
        const existingUser = users.find((u: any) => u.email === session?.user.email);
        if (existingUser) {
          userId = existingUser.id;
        } else {
          // Create user in our users table
          const createUserRes = await fetch("/api/users", {
            method: "POST",
            headers,
            body: JSON.stringify({
              email: session?.user.email,
              name: session?.user.name,
              image: session?.user.image,
            }),
          });
          const newUser = await createUserRes.json();
          userId = newUser.id;
        }
      } else {
        throw new Error("Failed to fetch users");
      }

      const payload = {
        userId,
        education: formData.education,
        skills: formData.skills,
        interests: formData.interests,
        experience: formData.experience,
        resumeUrl: formData.resumeUrl,
      };

      let response;
      if (profile?.id) {
        // Update existing profile
        response = await fetch(`/api/profiles?id=${profile.id}`, {
          method: "PUT",
          headers,
          body: JSON.stringify(payload),
        });
      } else {
        // Create new profile
        response = await fetch("/api/profiles", {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
        });
      }

      if (response.ok) {
        const savedProfile = await response.json();
        setProfile(savedProfile);
        toast.success("Profile saved successfully!");
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to save profile");
      }
    } catch (error) {
      console.error("Failed to save profile:", error);
      toast.error("An error occurred while saving your profile");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-[600px]" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Profile Setup</h1>
        <p className="text-muted-foreground">
          Complete your profile to get personalized career recommendations
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Your Information</CardTitle>
            <CardDescription>
              Tell us about your background, skills, and career interests
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Education */}
            <div className="space-y-2">
              <Label htmlFor="education">Education</Label>
              <Textarea
                id="education"
                placeholder="e.g., Bachelor's Degree in Computer Science from MIT"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                rows={3}
              />
              <p className="text-sm text-muted-foreground">
                Include your degrees, certifications, and relevant coursework
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label htmlFor="skills">Skills</Label>
              <div className="flex gap-2">
                <Input
                  id="skills"
                  placeholder="Add a skill (e.g., Python, React, Marketing)"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddSkill())}
                />
                <Button type="button" onClick={handleAddSkill} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1">
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              {formData.skills.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No skills added yet. Start adding your skills!
                </p>
              )}
            </div>

            {/* Interests */}
            <div className="space-y-2">
              <Label htmlFor="interests">Career Interests</Label>
              <div className="flex gap-2">
                <Input
                  id="interests"
                  placeholder="Add an interest (e.g., AI, Web Development, Design)"
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddInterest())}
                />
                <Button type="button" onClick={handleAddInterest} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.interests.map((interest) => (
                  <Badge key={interest} variant="outline" className="gap-1">
                    {interest}
                    <button
                      type="button"
                      onClick={() => handleRemoveInterest(interest)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              {formData.interests.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No interests added yet. What areas are you passionate about?
                </p>
              )}
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <Label htmlFor="experience">Work Experience</Label>
              <Textarea
                id="experience"
                placeholder="Describe your work experience, internships, projects, etc."
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                rows={5}
              />
              <p className="text-sm text-muted-foreground">
                Include job titles, companies, responsibilities, and achievements
              </p>
            </div>

            {/* Resume URL */}
            <div className="space-y-2">
              <Label htmlFor="resumeUrl">Resume Link (Optional)</Label>
              <div className="flex gap-2">
                <Input
                  id="resumeUrl"
                  type="url"
                  placeholder="https://drive.google.com/... or linkedin.com/in/yourname"
                  value={formData.resumeUrl}
                  onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                />
                <Button type="button" variant="outline" size="icon">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Provide a link to your resume, LinkedIn profile, or portfolio
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => fetchProfile()}
                disabled={isSaving}
              >
                Reset
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Profile
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}