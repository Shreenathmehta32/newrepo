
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
import { doctors } from "@/lib/data";
import { Doctor } from "@/lib/definitions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Phone, Star, Video, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";

function DoctorCard({ doctor }: { doctor: Doctor }) {
    const { t } = useTranslation();
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar className="w-20 h-20 border-2 border-primary">
            <AvatarImage src={doctor.avatarUrl} alt={doctor.name} />
            <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <CardTitle className="font-headline text-xl">{doctor.name}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>
                {doctor.rating} ({doctor.experience} {t('years')})
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="secondary">{t(doctor.counselingType)}</Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div>
          <h4 className="font-semibold text-sm">{t('Specializations')}</h4>
          <div className="flex flex-wrap gap-1 mt-1">
            {doctor.specializations.map((spec) => (
              <Badge key={spec} variant="outline">
                {t(spec)}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-sm">{t('Languages')}</h4>
          <p className="text-sm text-muted-foreground">{doctor.languages.map(t).join(", ")}</p>
        </div>
        <div>
          <h4 className="font-semibold text-sm">{t('Availability')}</h4>
          <p className="text-sm text-muted-foreground">{doctor.availability.map(t).join(", ")}</p>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4">
         <div className="flex items-center justify-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-1">
                <Video className="w-4 h-4" />
                <span className="text-xs">{t('Video')}</span>
            </div>
             <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                <span className="text-xs">{t('Phone')}</span>
            </div>
             <div className="flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                <span className="text-xs">{t('Chat')}</span>
            </div>
        </div>
        <Button asChild className="w-full">
            <Link href={`/consultation/${doctor.id}`}>{t('Book Appointment')}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ConsultationPage() {
    const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">{t('Choose a Counselor')}</h1>
        <p className="text-muted-foreground">
          {t('Find the right expert to support you on your journey.')}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
