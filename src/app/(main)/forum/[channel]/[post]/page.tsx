import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { forumComments, forumPosts } from "@/lib/data";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function ForumPostPage({
  params,
}: {
  params: { channel: string; post: string };
}) {
  const post = forumPosts.find((p) => p.id === params.post && p.channelId === params.channel);
  if (!post) {
    notFound();
  }

  const comments = forumComments.filter((c) => c.postId === post.id);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href={`/forum/${params.channel}`}>
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <p className="text-sm text-muted-foreground">Back to channel</p>
          <h1 className="text-2xl font-headline font-bold">{post.title}</h1>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row gap-4 items-start bg-secondary/30">
          <Avatar>
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.createdAt}</p>
          </div>
        </CardHeader>
        <CardContent className="p-6 text-base">
          <p>{post.content}</p>
        </CardContent>
      </Card>

      <h2 className="text-xl font-headline font-semibold mt-4">
        Replies ({comments.length})
      </h2>
      <div className="space-y-4">
        {comments.map((comment) => (
          <Card key={comment.id}>
            <CardHeader className="flex-row gap-4 items-center">
              <Avatar className="w-8 h-8">
                <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
                <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex items-baseline gap-2">
                <p className="font-semibold text-sm">{comment.author.name}</p>
                <p className="text-xs text-muted-foreground">{comment.createdAt}</p>
              </div>
            </CardHeader>
            <CardContent className="pb-4 pl-16">
              <p className="text-sm text-foreground">{comment.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-headline font-semibold">Add your reply</h3>
        </CardHeader>
        <CardContent>
          <Textarea placeholder="Share your thoughts respectfully..." rows={4}/>
        </CardContent>
        <CardFooter>
            <Button>Submit Reply</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
