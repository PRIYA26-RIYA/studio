"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  generatePersonalizedNewsFeed,
  PersonalizedNewsFeedInput,
} from "@/ai/flows/personalized-news-feed";
import { summarizeNews } from "@/ai/flows/summarize-news";
import Image from 'next/image';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2, BookOpen } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const formSchema = z.object({
  major: z.string().min(2, { message: "Major must be at least 2 characters." }),
  clubs: z.string().min(2, { message: "Please list at least one club or 'none'." }),
  interests: z.string().min(2, { message: "Please list at least one interest." }),
});

const initialNews = [
    { title: "Annual Tech Fest 'Innovate 2024' Announced", summary: "Get ready for the biggest tech event of the year! 'Innovate 2024' will feature coding competitions, workshops, and talks from industry leaders.", articleUrl: "https://example.com/news1" },
    { title: "Library Opening Hours Extended for Finals", summary: "To help students prepare for final exams, the central library will remain open 24/7 from next week until the end of the semester.", articleUrl: "https://example.com/news2" },
    { title: "University Basketball Team Wins Championship", summary: "A thrilling victory for the home team in the final seconds of the game secures the national championship title.", articleUrl: "https://example.com/news3" },
];

function NewsSummary({ articleUrl }: { articleUrl: string }) {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useState(() => {
    async function getSummary() {
      try {
        const result = await summarizeNews({ articleUrl });
        setSummary(result.summary);
      } catch (e) {
        setSummary("Could not generate summary for this article.");
      } finally {
        setIsLoading(false);
      }
    }
    getSummary();
  });

  return (
    <div className="py-4">
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Generating summary...</span>
        </div>
      ) : (
        <p className="text-muted-foreground">{summary}</p>
      )}
    </div>
  );
}


export default function NewsSection() {
  const [newsFeed, setNewsFeed] = useState<string[]>(initialNews.map(n => n.title));
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      major: "",
      clubs: "",
      interests: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const input: PersonalizedNewsFeedInput = {
      major: values.major,
      clubs: values.clubs.split(',').map(s => s.trim()),
      interests: values.interests.split(',').map(s => s.trim()),
    };
    try {
      const result = await generatePersonalizedNewsFeed(input);
      setNewsFeed(result.newsFeed);
    } catch (error) {
      console.error("Failed to generate news feed:", error);
      // Optionally set an error state to show in the UI
    } finally {
      setIsLoading(false);
    }
  }
  
  return (
    <div className="grid gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Personalize Your Feed</CardTitle>
          <CardDescription>
            Tell us about yourself to get a news feed tailored to your interests.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="major"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Major</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Computer Science" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="clubs"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Clubs (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Coding Club, Chess Club" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="interests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Interests (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. AI, Basketball, Music" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Feed
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && newsFeed.length === 0 ? (
            Array.from({length: 3}).map((_, i) => (
                <Card key={i} className="animate-pulse">
                    <div className="h-48 bg-muted rounded-t-lg"></div>
                    <CardHeader>
                        <div className="h-6 w-3/4 bg-muted rounded"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="h-4 w-full bg-muted rounded mb-2"></div>
                        <div className="h-4 w-5/6 bg-muted rounded"></div>
                    </CardContent>
                    <CardFooter>
                        <div className="h-10 w-28 bg-muted rounded"></div>
                    </CardFooter>
                </Card>
            ))
        ) : (
            newsFeed.map((newsItem, index) => {
              const image = PlaceHolderImages[index % PlaceHolderImages.length];
              return(
              <Card key={index} className="flex flex-col">
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint={image.imageHint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{newsItem}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex gap-2">
                    <Badge variant="secondary">Campus</Badge>
                    <Badge variant="secondary">Events</Badge>
                  </div>
                </CardContent>
                <CardFooter>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <BookOpen className="mr-2" />
                        Summarize
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{newsItem}</DialogTitle>
                        <DialogDescription>
                          AI-generated summary of the article.
                        </DialogDescription>
                      </DialogHeader>
                      <NewsSummary articleUrl={`https://example.com/news${index + 1}`} />
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
            )})
        )}
      </div>
    </div>
  );
}
