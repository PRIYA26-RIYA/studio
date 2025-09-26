import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DiscussionForum from "./_components/discussion-forum";

export default function CommunityPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Community & Collaboration</h1>
        <p className="text-muted-foreground">
          Connect with peers, get help, and study together.
        </p>
        <p className="mt-4 text-sm text-muted-foreground max-w-4xl">
            In the EduBuzz community, students can post their doubts, challenges, or difficulties related to studies. Experts, professionals, or senior students can reply with tips, explanations, and guidance to help them overcome those problems. This creates a supportive peer-learning environment where every doubt gets answered quickly.
        </p>
      </div>
       <Tabs defaultValue="forum">
        <TabsList>
          <TabsTrigger value="forum">Discussion Forums</TabsTrigger>
          <TabsTrigger value="study-rooms" disabled>Group Study Rooms</TabsTrigger>
          <TabsTrigger value="tutoring" disabled>Peer Tutoring</TabsTrigger>
        </TabsList>
        <TabsContent value="forum" className="mt-6">
          <DiscussionForum />
        </TabsContent>
        <TabsContent value="study-rooms">
          <p className="text-muted-foreground p-8 text-center">Group study rooms will be available here soon.</p>
        </TabsContent>
        <TabsContent value="tutoring">
          <p className="text-muted-foreground p-8 text-center">The peer tutoring platform will be available here soon.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
