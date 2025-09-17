
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { resources } from "@/lib/data";
import { Resource } from "@/lib/definitions";
import { Film, Headphones, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";

function ResourceCard({ resource }: { resource: Resource }) {
  const { t } = useTranslation();
  const Icon =
    resource.type === "video"
      ? Film
      : resource.type === "audio"
      ? Headphones
      : FileText;
  return (
    <Link href={resource.url} target="_blank" rel="noopener noreferrer">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-40 w-full">
            <Image
              src={resource.imageUrl}
              alt={resource.title}
              fill
              className="object-cover"
              data-ai-hint={resource.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Icon className="w-4 h-4" />
            <span className="capitalize">{t(resource.type)}</span>
          </div>
          <CardTitle className="font-headline text-lg mb-1">{t(resource.title)}</CardTitle>
          <CardDescription>{t(resource.description)}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function ResourcesPage() {
  const { t } = useTranslation();
  const allResources = resources;
  const videoResources = resources.filter((r) => r.type === "video");
  const audioResources = resources.filter((r) => r.type === "audio");
  const guideResources = resources.filter((r) => r.type === "guide");

  const resourceTabs = [
    { value: "all", label: t("All"), data: allResources },
    { value: "videos", label: t("Videos"), data: videoResources },
    { value: "audio", label: t("Audio"), data: audioResources },
    { value: "guides", label: t("Guides"), data: guideResources },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">{t('Resource Library')}</h1>
        <p className="text-muted-foreground">
          {t('Explore curated content to support your mental well-being.')}
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          {resourceTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
          ))}
        </TabsList>
        {resourceTabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.data.length > 0 ? (
              <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                {tab.data.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            ) : (
                <p className="text-center text-muted-foreground mt-8">{t('No resources found in this category.')}</p>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
