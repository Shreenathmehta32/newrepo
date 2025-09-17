
'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phq9Form } from "@/components/screening/phq9-form";
import { Gad7Form } from "@/components/screening/gad7-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";

export default function ScreeningPage() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">{t('Screening Tools')}</h1>
        <p className="text-muted-foreground">
          {t('Take a moment to check in with yourself. These tools are confidential and for self-assessment only.')}
        </p>
      </div>
      <Tabs defaultValue="phq9" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="phq9">{t('Depression (PHQ-9)')}</TabsTrigger>
          <TabsTrigger value="gad7">{t('Anxiety (GAD-7)')}</TabsTrigger>
        </TabsList>
        <TabsContent value="phq9" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('PHQ-9 Depression Screening')}</CardTitle>
              <CardDescription>
                {t('Over the last 2 weeks, how often have you been bothered by any of the following problems?')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Phq9Form />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="gad7" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">{t('GAD-7 Anxiety Screening')}</CardTitle>
              <CardDescription>
                {t('Over the last 2 weeks, how often have you been bothered by the following problems?')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Gad7Form />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
