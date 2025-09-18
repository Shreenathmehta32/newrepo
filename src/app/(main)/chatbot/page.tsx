'use client';
import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { continueConversation } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, Send, User } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending} aria-label="Send message">
      {pending ? '...' : <Send className="w-5 h-5" />}
    </Button>
  );
}

export default function ChatbotPage() {
  const { t } = useTranslation();
  const [state, formAction, isPending] = useActionState(continueConversation, {
    messages: [{
      role: 'model',
      content: t('Hello! I am HopeLine, your personal AI assistant. How are you feeling today?')
    }],
  });
  
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the bottom when new messages are added
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
    // Reset the form input after successful submission
    if (!isPending && state.error === undefined) {
        formRef.current?.reset();
    }
  }, [state.messages.length, isPending, state.error]);

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <h1 className="text-3xl font-headline font-bold mb-4">{t('AI Assistant')}</h1>
      <Card className="flex flex-col flex-1">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" />
            <span>{t('HopeLine Chat')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
            <div className="space-y-6">
              {state.messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-4',
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.role === 'model' && (
                    <Avatar className="w-8 h-8 border">
                        <AvatarFallback><Bot size={20}/></AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-md rounded-lg p-3 text-sm',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                   {message.role === 'user' && (
                    <Avatar className="w-8 h-8 border">
                       <AvatarFallback><User size={20}/></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter>
          <form action={formAction} ref={formRef} className="flex w-full items-center space-x-2">
            <Input
              name="message"
              placeholder={t('Type your message...')}
              className="flex-1"
              autoComplete="off"
              disabled={isPending}
            />
            <SubmitButton />
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
