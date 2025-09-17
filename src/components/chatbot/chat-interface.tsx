
"use client";

import { useFormStatus } from "react-dom";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { Bot, Send, User } from "lucide-react";
import { getBotResponse } from "@/app/(main)/chatbot/actions";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Label } from "../ui/label";
import { useTranslation } from "@/hooks/use-translation";

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

function SubmitButton() {
    const { t } = useTranslation();
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" aria-label={t("Send message")} disabled={pending}>
      <Send className="h-5 w-5" />
    </Button>
  );
}

export function ChatInterface() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "system",
      content: t("Welcome! I am here to help you find mental health resources. Please tell me what you're looking for, and select your region and language so I can provide the best support."),
    },
  ]);
  const [region, setRegion] = useState("semi-urban Punjab");
  const [language, setLanguage] = useState("English");
  
  const [formState, formAction] = useActionState(getBotResponse, {});
  const [isPending, startTransition] = useTransition();

  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formState.response) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: formState.response! },
      ]);
    } else if (formState.error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `${t('Sorry, an error occurred')}: ${formState.error}` },
      ]);
    }
  }, [formState, t]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleFormSubmit = (formData: FormData) => {
    const query = formData.get("query") as string;
    if (!query) return;

    setMessages((prev) => [...prev, { role: "user", content: query }]);
    
    startTransition(() => {
        formAction(formData);
    });

    formRef.current?.reset();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
      <Card className="mb-4">
        <CardContent className="p-4 grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="region-select">{t('Region')}</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger id="region-select">
                  <SelectValue placeholder={t("Select your region")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rural Bihar">{t('Rural Bihar')}</SelectItem>
                  <SelectItem value="semi-urban Punjab">{t('Semi-urban Punjab')}</SelectItem>
                  <SelectItem value="Delhi-NCR">{t('Delhi-NCR')}</SelectItem>
                  <SelectItem value="Bangalore Urban">{t('Bangalore Urban')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="language-select">{t('Language')}</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger id="language-select">
                  <SelectValue placeholder={t("Select your language")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                  <SelectItem value="Punjabi">Punjabi</SelectItem>
                  <SelectItem value="Kannada">Kannada</SelectItem>
                </SelectContent>
              </Select>
            </div>
        </CardContent>
      </Card>
      
      <div ref={scrollAreaRef} className="flex-grow overflow-y-auto pr-4 -mr-4 space-y-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={cn("flex items-start gap-4", {
              "justify-end": msg.role === "user",
            })}
          >
            {msg.role !== "user" && (
              <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </Avatar>
            )}
            <div
              className={cn(
                "max-w-md rounded-lg p-3 text-sm",
                {
                  "bg-primary text-primary-foreground": msg.role === "user",
                  "bg-muted": msg.role !== "user",
                  "bg-secondary/50 text-center text-xs text-muted-foreground w-full max-w-full": msg.role === "system",
                }
              )}
            >
              {msg.content}
            </div>
            {msg.role === "user" && (
              <Avatar className="w-8 h-8">
                <AvatarFallback>
                  <User className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        {isPending && (
            <div className="flex items-start gap-4">
                <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                </Avatar>
                <div className="max-w-md rounded-lg p-3 text-sm bg-muted">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-foreground rounded-full animate-pulse delay-0"></span>
                        <span className="h-2 w-2 bg-foreground rounded-full animate-pulse delay-150"></span>
                        <span className="h-2 w-2 bg-foreground rounded-full animate-pulse delay-300"></span>
                    </div>
                </div>
            </div>
        )}
      </div>

      <form ref={formRef} action={handleFormSubmit} className="mt-6 flex items-center gap-2">
        <Input
          name="query"
          placeholder={t("Ask for resources, e.g., 'therapists near me'...")}
          className="flex-grow"
          required
        />
        <input type="hidden" name="region" value={region} />
        <input type="hidden" name="language" value={language} />
        <SubmitButton />
      </form>
    </div>
  );
}
