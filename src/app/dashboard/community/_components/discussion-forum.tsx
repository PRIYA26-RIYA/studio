import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import { MessageSquare, Search, PlusCircle, ThumbsUp, GitBranch } from "lucide-react";
import { mockForumPosts, type ForumPost } from "@/lib/data";

function PostDetails({ post }: { post: ForumPost }) {
    return (
        <DialogContent className="max-w-3xl">
            <DialogHeader>
                <DialogTitle>{post.title}</DialogTitle>
                <DialogDescription>
                    <div className="flex items-center gap-4 text-sm pt-2">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={post.author.avatarUrl} />
                                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{post.author.name}</span>
                        </div>
                        <span>{post.timestamp}</span>
                        <Badge variant="secondary">{post.category}</Badge>
                    </div>
                </DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-6">
                <p>{post.content}</p>
                <div className="flex items-center gap-4">
                     <Button variant="outline" size="sm"><ThumbsUp className="mr-2" /> {post.upvotes}</Button>
                     <Button variant="outline" size="sm"><GitBranch className="mr-2" /> {post.replies.length} Replies</Button>
                </div>
                <h3 className="font-semibold text-lg border-b pb-2">Replies</h3>
                <div className="space-y-4">
                    {post.replies.map(reply => (
                        <div key={reply.id} className="flex gap-3">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={reply.author.avatarUrl} />
                                <AvatarFallback>{reply.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold">{reply.author.name}</span>
                                    <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                                </div>
                                <p className="text-sm">{reply.content}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
             <DialogFooter className="border-t pt-4">
                <div className="w-full space-y-2">
                    <Textarea placeholder="Write a reply..." />
                    <Button>Post Reply</Button>
                </div>
            </DialogFooter>
        </DialogContent>
    )
}

export default function DiscussionForum() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative flex-1 w-full md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search posts..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Select>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="cs101">CS101</SelectItem>
                  <SelectItem value="ma201">MA201</SelectItem>
                </SelectContent>
              </Select>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Post
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[525px]">
                  <DialogHeader>
                    <DialogTitle>Create a New Post</DialogTitle>
                    <DialogDescription>
                      Ask a question or share something with the community.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="title" className="text-right">
                        Title
                      </Label>
                      <Input id="title" placeholder="e.g. How to solve this integral?" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="category" className="text-right">
                        Category
                      </Label>
                       <Select>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="cs101">CS101</SelectItem>
                          <SelectItem value="ma201">MA201</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="content" className="text-right">
                        Content
                      </Label>
                      <Textarea id="content" placeholder="Explain your question in detail..." className="col-span-3 min-h-[120px]" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Create Post</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic</TableHead>
                <TableHead className="hidden sm:table-cell text-center">Replies</TableHead>
                <TableHead className="hidden sm:table-cell text-center">Upvotes</TableHead>
                <TableHead className="hidden md:table-cell">Last Activity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockForumPosts.map((post) => (
                <Dialog key={post.id}>
                    <TableRow className="cursor-pointer">
                        <DialogTrigger asChild>
                            <TableCell className="font-medium w-full">
                                 <div className="flex items-center gap-3">
                                    <Avatar className="hidden sm:flex h-9 w-9">
                                        <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                                        <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-bold">{post.title}</div>
                                        <div className="text-sm text-muted-foreground">
                                            By {post.author.name} in <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                                        </div>
                                    </div>
                                </div>
                            </TableCell>
                        </DialogTrigger>
                        <DialogTrigger asChild>
                            <TableCell className="hidden sm:table-cell text-center">
                                <div className="flex items-center justify-center gap-1">
                                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                                    {post.replies.length}
                                </div>
                            </TableCell>
                        </DialogTrigger>
                        <DialogTrigger asChild>
                            <TableCell className="hidden sm:table-cell text-center">
                                <div className="flex items-center justify-center gap-1">
                                    <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                                    {post.upvotes}
                                </div>
                            </TableCell>
                        </DialogTrigger>
                        <DialogTrigger asChild>
                            <TableCell className="hidden md:table-cell">
                                <div className="text-sm">{post.lastActivity.timestamp}</div>
                                <div className="text-xs text-muted-foreground">by {post.lastActivity.author}</div>
                            </TableCell>
                        </DialogTrigger>
                    </TableRow>
                    <PostDetails post={post} />
                </Dialog>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
