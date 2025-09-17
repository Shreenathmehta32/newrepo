
'use client';

import { ChatInterface } from "@/components/chatbot/chat-interface";
import { useTranslation } from "@/hooks/use-translation";

export default function ChatbotPage() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-3xl font-headline font-bold">{t('AI First-Aid Chatbot')}</h1>
        <p className="text-muted-foreground">
          {t('Get instant, confidential guidance and find resources tailored to you.')}
        </p>
      </div>
      <div className="flex-grow">
        <ChatInterface />
      </div>
    </div>
  );
}
