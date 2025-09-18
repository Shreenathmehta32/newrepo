
"use client";

import { useFormStatus } from "react-dom";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { Bot, Mic, Send, User, Volume2, MicOff } from "lucide-react";
import { getBotResponse } from "@/app/(main)/chatbot/actions";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "../ui/avatar";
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
            content: t("Welcome! I am here to help. You can talk to me by clicking the microphone button. Please select your region and language so I can provide the best support."),
        },
    ]);
    const [region, setRegion] = useState("semi-urban Punjab");
    const [language, setLanguage] = useState("English");
    const [isListening, setIsListening] = useState(false);
    const [query, setQuery] = useState("");
    
    const [formState, formAction] = useActionState(getBotResponse, {response: undefined, error: undefined});
    const [isPending, startTransition] = useTransition();

    const formRef = useRef<HTMLFormElement>(null);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    const speak = (text: string) => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = language.split('-')[0];
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
        if (formState.response) {
            const responseContent = formState.response!;
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: responseContent },
            ]);
            speak(responseContent);
        } else if (formState.error) {
            const errorContent = `${t('Sorry, an error occurred')}: ${formState.error}`;
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: errorContent },
            ]);
            speak(errorContent);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formState]);
    
    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
    }, [messages]);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = language;

            recognitionRef.current.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setQuery(transcript);
                formRef.current?.requestSubmit();
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };
            
            recognitionRef.current.onend = () => {
                setIsListening(false);
            }
        }
    }, [language]);
    
    const handleListen = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            if (recognitionRef.current) {
                recognitionRef.current.start();
                setIsListening(true);
            } else {
                alert(t("Your browser does not support speech recognition."));
            }
        }
    }

    const handleFormSubmit = (formData: FormData) => {
        const currentQuery = formData.get("query") as string;
        if (!currentQuery) return;

        setMessages((prev) => [...prev, { role: "user", content: currentQuery }]);
        
        const history = messages.filter(m => m.role === 'user' || m.role === 'assistant').slice(-10);
        formData.append("history", JSON.stringify(history));

        startTransition(() => {
            formAction(formData);
        });

        setQuery("");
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
                                <SelectItem value="en-IN">English (India)</SelectItem>
                                <SelectItem value="hi-IN">Hindi</SelectItem>
                                <SelectItem value="pa-IN">Punjabi</SelectItem>
                                <SelectItem value="kn-IN">Kannada</SelectItem>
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
                                "max-w-md rounded-lg p-3 text-sm relative group",
                                {
                                    "bg-primary text-primary-foreground": msg.role === "user",
                                    "bg-muted": msg.role !== "user",
                                    "bg-secondary/50 text-center text-xs text-muted-foreground w-full max-w-full": msg.role === "system",
                                }
                            )}
                        >
                            {msg.content}
                            {msg.role === 'assistant' && (
                                <Button size="icon" variant="ghost" className="absolute -top-2 -right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => speak(msg.content)}>
                                    <Volume2 className="w-4 h-4"/>
                                </Button>
                            )}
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
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("Ask for help or resources...")}
                    className="flex-grow"
                    required
                />
                <input type="hidden" name="region" value={region} />
                <input type="hidden" name="language" value={language} />
                <Button type="button" size="icon" variant={isListening ? "destructive" : "outline"} onClick={handleListen}>
                    {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </Button>
                <SubmitButton />
            </form>
        </div>
    );
}
