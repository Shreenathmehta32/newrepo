
'use client';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { volunteers } from "@/lib/data";
import { Volunteer } from "@/lib/definitions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Video } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";

function VolunteerCard({ volunteer }: { volunteer: Volunteer }) {
    const { t } = useTranslation();
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20 border-2 border-primary">
            <AvatarImage src={volunteer.avatarUrl} alt={volunteer.name} />
            <AvatarFallback>{volunteer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <CardTitle className="font-headline text-xl">{volunteer.name}</CardTitle>
            <CardDescription>{t(volunteer.description)}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div>
          <h4 className="font-semibold text-sm">{t('Can help with...')}</h4>
          <div className="flex flex-wrap gap-1 mt-1">
            {volunteer.specializations.map((spec) => (
              <Badge key={spec} variant="outline">
                {t(spec)}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-sm">{t('Languages')}</h4>
          <p className="text-sm text-muted-foreground">{volunteer.languages.map(t).join(", ")}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
            <Link href={`/volunteers/${volunteer.id}`}>
                <Video className="w-4 h-4 mr-2" />
                {t('Start Video Call')}
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function VolunteersPage() {
    const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">{t('Connect with a Volunteer')}</h1>
        <p className="text-muted-foreground">
          {t('Talk to a trained peer supporter who is here to listen.')}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {volunteers.map((volunteer) => (
          <VolunteerCard key={volunteer.id} volunteer={volunteer} />
        ))}
      </div>
    </div>
  );
}
