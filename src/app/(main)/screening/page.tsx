import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phq9Form } from "@/components/screening/phq9-form";
import { Gad7Form } from "@/components/screening/gad7-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ScreeningPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Screening Tools</h1>
        <p className="text-muted-foreground">
          Take a moment to check in with yourself. These tools are confidential
          and for self-assessment only.
        </p>
      </div>
      <Tabs defaultValue="phq9" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="phq9">Depression (PHQ-9)</TabsTrigger>
          <TabsTrigger value="gad7">Anxiety (GAD-7)</TabsTrigger>
        </TabsList>
        <TabsContent value="phq9" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">PHQ-9 Depression Screening</CardTitle>
              <CardDescription>
                Over the last 2 weeks, how often have you been bothered by any of the following problems?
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
              <CardTitle className="font-headline">GAD-7 Anxiety Screening</CardTitle>
              <CardDescription>
                Over the last 2 weeks, how often have you been bothered by the following problems?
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
