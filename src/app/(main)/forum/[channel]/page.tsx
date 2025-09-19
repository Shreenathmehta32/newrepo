
'use client';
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
import { notFound, useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { DialogClose } from "@radix-ui/react-dialog";

export default function ForumChannelPage() {
  const { t } = useTranslation();
  const params = useParams<{ channel: string }>();
  const { toast } = useToast();
  const channel = forumChannels.find((c) => c.id === params.channel);
  if (!channel) {
    notFound();
  }

  const posts = forumPosts.filter((p) => p.channelId === channel.id);
  
  const handleNewDiscussion = () => {
      toast({
        title: t('Discussion Posted'),
        description: t('Your new discussion has been successfully posted.'),
      });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/forum">
            <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-headline font-bold">{t(channel.name)}</h1>
          <p className="text-muted-foreground">{t(channel.description)}</p>
        </div>
      </div>

      <div className="flex justify-end">
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                  <PenSquare className="mr-2 h-4 w-4" />
                  {t('Start a New Discussion')}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{t('Start a New Discussion')}</DialogTitle>
                    <DialogDescription>
                        {t("Share your thoughts with the community. Please be respectful.")}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title" className="text-right">
                            {t('Title')}
                        </Label>
                        <Input id="title" placeholder={t("Your discussion title...")} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="content" className="text-right mt-2">
                           {t('Content')}
                        </Label>
                        <Textarea id="content" placeholder={t("Write your post content here...")} className="col-span-3" rows={5}/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="submit" onClick={handleNewDiscussion}>{t('Post Discussion')}</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('Discussion')}</TableHead>
                <TableHead className="hidden md:table-cell text-center">{t('Replies')}</TableHead>
                <TableHead className="hidden md:table-cell">{t('Author')}</TableHead>
                <TableHead className="text-right">{t('Last Activity')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post: ForumPost) => (
                <TableRow key={post.id} className="cursor-pointer">
                  <TableCell>
                    <Link href={`/forum/${channel.id}/${post.id}`} className="block">
                      <div className="font-medium text-foreground hover:text-primary transition-colors">{t(post.title)}</div>
                      <div className="text-muted-foreground md:hidden text-xs mt-1 flex items-center gap-4">
                        <span>by {t(post.author.name)}</span>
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
                    <Link href={`/forum/${channel.id}/${post.id}`}>{t(post.author.name)}</Link>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/forum/${channel.id}/${post.id}`}>{t(post.createdAt)}</Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {posts.length === 0 && (
        <div className="text-center text-muted-foreground py-12">
            <p>{t('No discussions here yet.')}</p>
            <p>{t('Be the first to start one!')}</p>
        </div>
      )}
    </div>
  );
}
