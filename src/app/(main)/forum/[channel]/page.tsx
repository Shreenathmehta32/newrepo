import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { forumChannels, forumPosts } from "@/lib/data";
import { ForumPost } from "@/lib/definitions";
import { ArrowLeft, MessageCircle, PenSquare } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function ForumChannelPage({
  params,
}: {
  params: { channel: string };
}) {
  const channel = forumChannels.find((c) => c.id === params.channel);
  if (!channel) {
    notFound();
  }

  const posts = forumPosts.filter((p) => p.channelId === channel.id);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/forum">
            <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-headline font-bold">{channel.name}</h1>
          <p className="text-muted-foreground">{channel.description}</p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button>
          <PenSquare className="mr-2 h-4 w-4" />
          Start a New Discussion
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Discussion</TableHead>
                <TableHead className="hidden md:table-cell text-center">Replies</TableHead>
                <TableHead className="hidden md:table-cell">Author</TableHead>
                <TableHead className="text-right">Last Activity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post: ForumPost) => (
                <TableRow key={post.id} className="cursor-pointer">
                  <TableCell>
                    <Link href={`/forum/${channel.id}/${post.id}`} className="block">
                      <div className="font-medium text-foreground hover:text-primary transition-colors">{post.title}</div>
                      <div className="text-muted-foreground md:hidden text-xs mt-1 flex items-center gap-4">
                        <span>by {post.author.name}</span>
                        <div className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {post.replyCount}
                        </div>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-center">
                    <Link href={`/forum/${channel.id}/${post.id}`} className="flex items-center justify-center gap-2">
                      <MessageCircle className="h-4 w-4 text-muted-foreground" />
                      {post.replyCount}
                    </Link>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Link href={`/forum/${channel.id}/${post.id}`}>{post.author.name}</Link>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/forum/${channel.id}/${post.id}`}>{post.createdAt}</Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {posts.length === 0 && (
        <div className="text-center text-muted-foreground py-12">
            <p>No discussions here yet.</p>
            <p>Be the first to start one!</p>
        </div>
      )}
    </div>
  );
}

// Added Card and CardContent for consistency, but the prompt's table doesn't require it. Let's wrap Table in Card.
import { Card, CardContent } from "@/components/ui/card";
