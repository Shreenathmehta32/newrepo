
'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { doctors } from '@/lib/data';
import { Doctor } from '@/lib/definitions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';

function StepIndicator({ currentStep }: { currentStep: number }) {
  const { t } = useTranslation();
  const steps = [t('Date & Time'), t('Your Details'), t('Confirmation')];
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                index + 1 < currentStep
                  ? 'bg-primary text-primary-foreground'
                  : index + 1 === currentStep
                  ? 'bg-primary text-primary-foreground ring-4 ring-primary/30'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {index + 1 < currentStep ? <CheckCircle2 size={16} /> : index + 1}
            </div>
            <p
              className={cn(
                'text-xs mt-2',
                index + 1 <= currentStep
                  ? 'font-semibold text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {step}
            </p>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                'flex-1 h-px mx-4',
                index + 1 < currentStep ? 'bg-primary' : 'bg-border'
              )}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
}

function DoctorProfileCard({ doctor }: { doctor: Doctor }) {
    const { t } = useTranslation();
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row gap-4 items-center bg-secondary/30 p-4">
        <Avatar className="w-16 h-16 border">
          <AvatarImage src={doctor.avatarUrl} alt={doctor.name} />
          <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-xl">{doctor.name}</CardTitle>
          <CardDescription>{t(doctor.counselingType)}</CardDescription>
        </div>
      </CardHeader>
    </Card>
  );
}

function DateTimeStep({
  doctor,
  onNext,
}: {
  doctor: Doctor;
  onNext: (date: Date, time: string) => void;
}) {
  const { t } = useTranslation();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('Select Date & Time')}</CardTitle>
        <CardDescription>
          {t('Choose an available slot with {doctorName}', { doctorName: doctor.name })}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
          />
        </div>
        <div className="space-y-4">
          <h3 className="font-semibold text-center md:text-left">
            {t('Available Time Slots')}
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
            {timeSlots.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? 'default' : 'outline'}
                onClick={() => setSelectedTime(time)}
                className="flex items-center gap-2"
              >
                <Clock size={16} />
                {time}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button
          onClick={() => onNext(date!, selectedTime!)}
          disabled={!date || !selectedTime}
        >
          {t('Next')} <ChevronRight size={16} />
        </Button>
      </CardFooter>
    </Card>
  );
}

function DetailsStep({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: (details: { name: string; email: string; phone: string }) => void;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext({ name, email, phone });
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>{t('Your Details')}</CardTitle>
          <CardDescription>
            {t('Please provide your information to confirm the appointment.')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t('Full Name')}</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t('Email Address')}</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john.doe@example.com"
                required
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">{t('Phone Number')}</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                required
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <Button variant="outline" onClick={onBack}>
            <ChevronLeft size={16} /> {t('Back')}
          </Button>
          <Button type="submit">
            {t('Confirm Appointment')} <ChevronRight size={16} />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

function ConfirmationStep({
  doctor,
  bookingDetails,
  onDone,
}: {
  doctor: Doctor;
  bookingDetails: any;
  onDone: () => void;
}) {
    const { t } = useTranslation();
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
        <CardTitle className="text-2xl">{t('Appointment Confirmed!')}</CardTitle>
        <CardDescription>
          {t('Your appointment has been successfully booked.')}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border rounded-lg p-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('Counselor')}:</span>
            <span className="font-semibold">{doctor.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('Date')}:</span>
            <span className="font-semibold">{bookingDetails.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('Time')}:</span>
            <span className="font-semibold">{bookingDetails.time}</span>
          </div>
        </div>
        <div className="border rounded-lg p-4 space-y-3">
          <h4 className="font-semibold">{t('Your Details')}</h4>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('Name')}:</span>
            <span className="font-semibold">{bookingDetails.details.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('Email')}:</span>
            <span className="font-semibold">
              {bookingDetails.details.email}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="justify-center">
        <Button onClick={onDone}>{t('Back to Dashboard')}</Button>
      </CardFooter>
    </Card>
  );
}

export default function BookAppointmentPage() {
  const { t } = useTranslation();
  const params = useParams<{ id: string }>();
  const doctor = doctors.find((d) => d.id === params.id);

  const [step, setStep] = useState(1);
  const [bookingDetails, setBookingDetails] = useState({
    date: '',
    time: '',
    details: { name: '', email: '', phone: '' },
  });

  if (!doctor) {
    return notFound();
  }

  const handleDateTimeNext = (date: Date, time: string) => {
    setBookingDetails((prev) => ({
      ...prev,
      date: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: time,
    }));
    setStep(2);
  };

  const handleDetailsNext = (details: {
    name: string;
    email: string;
    phone: string;
  }) => {
    setBookingDetails((prev) => ({ ...prev, details }));
    setStep(3);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <Link
        href="/consultation"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ChevronLeft size={16} />
        {t('Back to Counselors')}
      </Link>
      <DoctorProfileCard doctor={doctor} />

      <StepIndicator currentStep={step} />

      {step === 1 && (
        <DateTimeStep doctor={doctor} onNext={handleDateTimeNext} />
      )}
      {step === 2 && (
        <DetailsStep onBack={handleBack} onNext={handleDetailsNext} />
      )}
      {step === 3 && (
        <ConfirmationStep
          doctor={doctor}
          bookingDetails={bookingDetails}
          onDone={() => (window.location.href = '/')}
        />
      )}
    </div>
  );
}
