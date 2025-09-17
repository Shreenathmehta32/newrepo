
"use client";

import { useState, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, Lightbulb } from "lucide-react";

import { phq9Questions } from "@/lib/data";
import { ScreeningQuestion } from "@/lib/definitions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getSuggestions } from "@/app/(main)/screening/actions";
import { Input } from "../ui/input";

function getInterpretation(score: number): {
  severity: string;
  recommendation: string;
} {
  if (score <= 4)
    return {
      severity: "Minimal depression",
      recommendation:
        "Your score suggests you may have minimal or no symptoms of depression. Monitoring your mood is a good practice.",
    };
  if (score <= 9)
    return {
      severity: "Mild depression",
      recommendation:
        "You may be experiencing mild depressive symptoms. Self-help strategies and continued monitoring are recommended.",
    };
  if (score <= 14)
    return {
      severity: "Moderate depression",
      recommendation:
        "Your symptoms are consistent with moderate depression. It is advisable to discuss your symptoms with a professional.",
    };
  if (score <= 19)
    return {
      severity: "Moderately severe depression",
      recommendation:
        "You are likely experiencing moderately severe depression. Seeking professional help is strongly recommended.",
    };
  return {
    severity: "Severe depression",
    recommendation:
      "Your score indicates severe depression. It is very important to seek professional help as soon as possible.",
  };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Getting Suggestions..." : "Get AI Suggestions"}
    </Button>
  );
}

export function Phq9Form() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState<number | null>(null);
  const [formState, formAction] = useActionState(getSuggestions, {});

  const handleValueChange = (index: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [index]: parseInt(value) }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
    setScore(totalScore);
  };

  if (score !== null) {
    const interpretation = getInterpretation(score);
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your PHQ-9 Result</CardTitle>
          <CardDescription>
            This is a screening tool and not a diagnosis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <AlertTitle className="text-2xl font-bold flex items-center justify-between">
              <span>Your Score: {score}</span>
              <span className="text-lg font-medium">
                ({interpretation.severity})
              </span>
            </AlertTitle>
            <AlertDescription>
              {interpretation.recommendation}
            </AlertDescription>
          </Alert>

          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Personalized AI Suggestions</CardTitle>
              <CardDescription>
                For more tailored advice, please provide your region. This helps us find local resources.
              </CardDescription>
            </CardHeader>
            <form action={formAction}>
              <CardContent className="space-y-4">
                <input type="hidden" name="phq9Score" value={score} />
                <input type="hidden" name="gad7Score" value={0} />
                <div>
                  <Label htmlFor="region">Your Region (e.g., Rural Bihar, Mumbai)</Label>
                  <Input name="region" id="region" placeholder="Enter your region" required/>
                </div>
                 {formState.error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>{formState.error}</AlertDescription>
                    </Alert>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => setScore(null)}>
                  Retake Test
                </Button>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>

          {formState.suggestions && (
              <Alert variant="default" className="bg-primary/10">
                <Lightbulb className="h-4 w-4 text-primary" />
                <AlertTitle className="font-headline text-primary">Here are some suggestions for you</AlertTitle>
                <AlertDescription className="text-foreground">
                  {formState.suggestions}
                </AlertDescription>
              </Alert>
            )}
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {phq9Questions.map((item: ScreeningQuestion, index) => (
        <Card key={index} className="shadow-sm">
          <CardContent className="p-6">
            <Label className="text-base">
              {index + 1}. {item.question}
            </Label>
            <RadioGroup
              className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4"
              onValueChange={(value) => handleValueChange(index, value)}
              required
            >
              {item.options.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={String(option.value)} id={`q${index}o${option.value}`} />
                  <Label htmlFor={`q${index}o${option.value}`}>{option.text}</Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      ))}
      <Button
        type="submit"
        className="w-full"
        disabled={Object.keys(answers).length !== phq9Questions.length}
      >
        Calculate My Score
      </Button>
    </form>
  );
}
