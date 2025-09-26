import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import NewsSection from "./_components/news-section";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Daily Updates</h1>
          <p className="text-muted-foreground">Campus updates tailored for you.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>
      
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="campus">Campus News</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="major">Your Major</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <NewsSection />
        </TabsContent>
        <TabsContent value="campus">
          <p className="text-muted-foreground p-8 text-center">Campus news will appear here.</p>
        </TabsContent>
        <TabsContent value="events">
          <p className="text-muted-foreground p-8 text-center">Events will appear here.</p>
        </TabsContent>
        <TabsContent value="major">
          <p className="text-muted-foreground p-8 text-center">News related to your major will appear here.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
