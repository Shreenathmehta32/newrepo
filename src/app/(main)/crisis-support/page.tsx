
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Phone, HeartPulse, ShieldAlert, Ear } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useTranslation } from "@/hooks/use-translation";

const nationalHelplines = [
    { name: "Vandrevala Foundation", phone: "9999 666 555", description: "24/7 Crisis Helpline" },
    { name: "AASRA", phone: "91-9820466726", description: "24/7 Suicide Prevention" },
    { name: "Sneha Foundation", phone: "044-24640050", description: "24/7 Emotional Support" },
];

const regionalCenters = [
    { region: "North India", coverage: "Delhi, Punjab, Haryana, UP", phone: "011-23389090" },
    { region: "South India", coverage: "Tamil Nadu, Karnataka, Kerala", phone: "044-24640050" },
    { region: "West India", coverage: "Maharashtra, Gujarat, Rajasthan", phone: "022-27546669" },
]

export default function CrisisSupportPage() {
    const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <ShieldAlert className="w-8 h-8 text-destructive" />
          {t('Crisis Support')}
        </h1>
        <p className="text-muted-foreground">
          {t('If you are in immediate distress, please reach out. Help is available.')}
        </p>
      </div>

      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{t('You Are Not Alone')}</AlertTitle>
        <AlertDescription>
          {t('These resources are available to provide immediate, confidential support. Please do not hesitate to use them.')}
        </AlertDescription>
      </Alert>

       <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">{t('National Crisis Helplines')}</CardTitle>
          <CardDescription>{t('Available 24/7 across India. Your call is confidential.')}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {nationalHelplines.map((helpline) => (
            <Card key={helpline.name} className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="text-lg">{t(helpline.name)}</CardTitle>
                <CardDescription>{t(helpline.description)}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href={`tel:${helpline.phone}`} className="flex items-center gap-2 text-lg font-bold text-primary hover:underline">
                  <Phone className="w-5 h-5" />
                  <span>{helpline.phone}</span>
                </a>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
      
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">{t('Immediate Coping Strategies')}</CardTitle>
                <CardDescription>{t('Techniques to help you ground yourself in a moment of crisis.')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold flex items-center gap-2"><Ear className="w-5 h-5 text-primary"/> {t('Grounding (5-4-3-2-1)')}</h3>
                    <ul className="list-disc pl-5 mt-2 text-sm text-muted-foreground space-y-1">
                        <li><b>5</b> {t('things you can see')}</li>
                        <li><b>4</b> {t('things you can touch')}</li>
                        <li><b>3</b> {t('things you can hear')}</li>
                        <li><b>2</b> {t('things you can smell')}</li>
                        <li><b>1</b> {t('thing you can taste')}</li>
                    </ul>
                </div>
                 <div>
                    <h3 className="font-semibold flex items-center gap-2"><HeartPulse className="w-5 h-5 text-primary"/> {t('Breathing Exercise')}</h3>
                    <ul className="list-disc pl-5 mt-2 text-sm text-muted-foreground space-y-1">
                        <li>{t('Breathe in for')} <b>4</b> {t('counts')}</li>
                        <li>{t('Hold for')} <b>4</b> {t('counts')}</li>
                        <li>{t('Breathe out for')} <b>6</b> {t('counts')}</li>
                        <li>{t('Repeat 5-10 times')}</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">{t('Regional Support Centers')}</CardTitle>
                <CardDescription>{t('Contact numbers for support in your region.')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {regionalCenters.map(center => (
                    <div key={center.region}>
                        <h3 className="font-semibold">{t(center.region)}</h3>
                        <p className="text-xs text-muted-foreground">{t(center.coverage)}</p>
                        <a href={`tel:${center.phone}`} className="flex items-center gap-2 text-md font-bold text-primary hover:underline mt-1">
                            <Phone className="w-4 h-4" />
                            <span>{center.phone}</span>
                        </a>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
      
    </div>
  );
}
