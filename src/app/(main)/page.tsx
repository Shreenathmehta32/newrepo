
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ClipboardCheck,
  Library,
  MessagesSquare,
  ArrowRight,
  Users,
  BookUser,
  Bot,
  Trophy,
  Flame,
  Star,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTranslation } from "@/hooks/use-translation";
import { useEffect, useState } from "react";
import { UserProfile } from "@/lib/definitions";
import { Skeleton } from "@/components/ui/skeleton";

function GamificationStatus() {
  const { t } = useTranslation();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      try {
        const response = await fetch('/api/user/profile');
        if (response.ok) {
            const data = await response.json();
            setProfile(data);
        } else {
            setProfile(null);
        }
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  if (loading) {
    return <Skeleton className="h-24 w-full" />
  }

  if (!profile || profile.streak === 0) {
    return (
      <Card className="bg-primary/10">
        <CardHeader>
          <CardTitle className="font-headline">{t('Start Your Journey')}</CardTitle>
          <CardDescription>{t('Check in with your mood today to begin your streak.')}</CardDescription>
        </CardHeader>
        <CardContent>
           <Button asChild>
              <Link href="/diary">{t('Make Your First Entry')}</Link>
           </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-gradient-to-br from-primary/10 to-amber-50">
      <CardHeader>
        <CardTitle className="font-headline">{t('Your Progress')}</CardTitle>
        <CardDescription>{t("Keep up the great work on your wellness journey!")}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-around text-center">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 text-3xl font-bold text-orange-500">
            <Flame className="w-7 h-7" /> {profile.streak}
          </div>
          <p className="text-sm text-muted-foreground">{t('Day Streak')}</p>
        </div>
         <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 text-3xl font-bold text-amber-500">
            <Star className="w-7 h-7" /> {profile.points}
          </div>
          <p className="text-sm text-muted-foreground">{t('Points')}</p>
        </div>
         <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 text-3xl font-bold text-blue-500">
            <Trophy className="w-7 h-7" /> {profile.badges.length}
          </div>
          <p className="text-sm text-muted-foreground">{t('Badges')}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const { t } = useTranslation();
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-image");

  const features = [
    {
      title: t("AI Chatbot"),
      description: t("Talk to an empathetic AI assistant anytime you need to talk."),
      href: "/chatbot",
      icon: Bot,
      imgId: "dashboard-chatbot",
    },
    {
      title: t("Resource Library"),
      description: t("Explore articles, videos, and guides for mental wellness."),
      href: "/resources",
      icon: Library,
      imgId: "dashboard-resources",
    },
    {
      title: t("Screening Tools"),
      description: t("Take confidential self-assessments for early symptom tracking."),
      href: "/screening",
      icon: ClipboardCheck,
      imgId: "dashboard-screening",
    },
    {
      title: t("Peer Support Forum"),
      description: t("Connect with others in a safe, moderated community."),
      href: "/forum",
      icon: MessagesSquare,
      imgId: "dashboard-forum",
    },
    {
      title: t("Connect with Volunteers"),
      description: t("Talk to a trained peer supporter who is here to listen."),
      href: "/volunteers",
      icon: Users,
      imgId: "dashboard-volunteers",
    },
    {
      title: t("Private Diary"),
      description: t("A secure and private space for your thoughts."),
      href: "/diary",
      icon: BookUser,
      imgId: "dashboard-diary",
    },
  ];

  const howItWorks = [
    {
      icon: ClipboardCheck,
      title: t("Check-In"),
      description: t("Use our confidential screening tools to understand your current emotional state."),
    },
    {
      icon: Library,
      title: t("Get Guidance"),
      description: t("Explore our resource library for self-help guides and information."),
    },
    {
      icon: Users,
      title: t("Connect"),
      description: t("Join our peer forums or book a session with a professional counselor for deeper support."),
    },
  ];

  const testimonials = [
    {
      quote: t("The resources helped me understand what I was going through. It was a great first step."),
      author: t("Ananya, 2nd Year Engineering"),
      avatar: "https://i.pravatar.cc/150?u=ananya",
    },
    {
      quote: t("I was hesitant to talk to anyone, but the anonymity of the forum made it easier. Reading others' experiences made me feel less alone."),
      author: t("Rohan, 3rd Year Arts"),
      avatar: "https://i.pravatar.cc/150?u=rohan",
    },
    {
      quote: t("Booking a session with a counselor was straightforward. It was a huge step for me, and this platform made it accessible."),
      author: t("Priya, 1st Year Commerce"),
      avatar: "https://i.pravatar.cc/150?u=priya",
    },
  ];

  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-24">
      {/* Hero Section */}
      <section className="relative -mx-4 -mt-4 sm:-mx-6 sm:-mt-6 md:mx-0 md:mt-0">
        <div className="relative h-64 md:h-80 lg:h-96 w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              priority
              className="object-cover md:rounded-lg"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent md:rounded-lg" />
        </div>
        <div className="relative px-4 sm:px-6 -mt-16 md:mt-0 md:absolute md:inset-0 md:flex md:items-center">
          <div className="md:p-12 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-foreground">
              {t("Your Confidential Space")} <br /> {t("for Mental Wellness")}
            </h1>
            <p className="mt-2 lg:mt-4 max-w-lg mx-auto md:mx-0 text-md lg:text-lg text-foreground/80">
              {t("HopeLine provides Indian college students with accessible and anonymous tools to navigate mental health challenges.")}
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/resources">
                {t("Explore Resources")} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Gamification Status Section */}
      <section>
        <GamificationStatus />
      </section>

      {/* How It Works Section */}
      <section className="text-center">
        <h2 className="text-2xl md:text-3xl font-headline font-bold">
          {t("A Simple Path to Support")}
        </h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          {t("We've designed a clear and simple process to help you find the support you need, whenever you need it.")}
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {howItWorks.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <step.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-lg font-headline font-semibold">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-2xl md:text-3xl font-headline font-bold text-center">
          {t("Explore Our Services")}
        </h2>
        <p className="mt-2 text-muted-foreground text-center max-w-2xl mx-auto">
          {t("A suite of tools designed to provide support, knowledge, and connection on your mental wellness journey.")}
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
          {features.map((feature) => {
            const placeholder = PlaceHolderImages.find(
              (p) => p.id === feature.imgId
            );
            return (
              <Link href={feature.href} key={feature.title}>
                <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                    <div>
                      <CardTitle className="font-headline">
                        {feature.title}
                      </CardTitle>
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
      </section>

      {/* Testimonials Section */}
      <section>
        <h2 className="text-2xl md:text-3xl font-headline font-bold text-center">
          {t("From Our Community")}
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.author}
              className="flex flex-col justify-between"
            >
              <CardContent className="pt-6">
                <p className="italic">"{testimonial.quote}"</p>
              </CardContent>
              <CardHeader className="flex-row gap-4 items-center pt-2">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={testimonial.avatar} />
                  <AvatarFallback>
                    {testimonial.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{testimonial.author}</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-secondary/50 rounded-lg p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-headline font-bold">
          {t("Ready to Take the First Step?")}
        </h2>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          {t("Our community forum and resource library are available to you 24/7.")}
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/forum">
            {t("Join the Community")} <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
