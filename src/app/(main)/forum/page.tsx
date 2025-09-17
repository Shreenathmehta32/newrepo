
'use client';
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { forumChannels } from "@/lib/data";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";

export default function ForumPage() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">{t('Peer Support Forum')}</h1>
        <p className="text-muted-foreground">
          {t('Connect, share, and find support in a community that understands.')}
        </p>
      </div>
      <div className="space-y-4">
        <h2 className="text-xl font-headline font-semibold">{t('Channels')}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {forumChannels.map((channel) => (
            <Link href={`/forum/${channel.id}`} key={channel.id}>
              <Card className="hover:bg-accent transition-colors">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <channel.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="font-headline text-lg">{t(channel.name)}</CardTitle>
                      <CardDescription>{t(channel.description)}</CardDescription>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
