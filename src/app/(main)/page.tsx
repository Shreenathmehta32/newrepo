import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot, ClipboardCheck, Library, MessagesSquare } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const features = [
  {
    title: "AI First-Aid Chatbot",
    description: "Get instant, anonymous support and self-help strategies.",
    href: "/chatbot",
    icon: Bot,
    imgId: "dashboard-chatbot",
  },
  {
    title: "Resource Library",
    description: "Explore articles, videos, and guides for mental wellness.",
    href: "/resources",
    icon: Library,
    imgId: "dashboard-resources",
  },
  {
    title: "Screening Tools",
    description: "Take confidential self-assessments for early symptom tracking.",
    href: "/screening",
    icon: ClipboardCheck,
    imgId: "dashboard-screening",
  },
  {
    title: "Peer Support Forum",
    description: "Connect with others in a safe, moderated community.",
    href: "/forum",
    icon: MessagesSquare,
    imgId: "dashboard-forum",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Welcome to Manas Saathi
        </h1>
        <p className="text-muted-foreground">
          Your confidential space for mental wellness and support.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {features.map((feature) => {
          const placeholder = PlaceHolderImages.find(
            (p) => p.id === feature.imgId
          );
          return (
            <Link href={feature.href} key={feature.title}>
              <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                  <div>
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  {placeholder && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={placeholder.imageUrl}
                        alt={placeholder.description}
                        fill
                        className="object-cover rounded-md"
                        data-ai-hint={placeholder.imageHint}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
