'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useGiftStore } from '@/store/useGiftStore';
import StepIndicator from '@/components/studio/StepIndicator';
import StepName from './steps/StepName';
import StepPhotos from './steps/StepPhotos';
import StepMessage from './steps/StepMessage';
import StepPreview from './steps/StepPreview';

const STEPS = ['Name', 'Photos', 'Message', 'Preview & Pay'];
const TOTAL = STEPS.length;

export default function CreatePage() {
  const router = useRouter();
  const currentStep = useGiftStore((s) => s.currentStep);
  const setStep = useGiftStore((s) => s.setStep);

  useEffect(() => {
    // Auth guard
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push('/studio/login');
    });
  }, [router]);

  const goNext = () => setStep(Math.min(currentStep + 1, TOTAL));
  const goBack = () => setStep(Math.max(currentStep - 1, 1));

  return (
    <div className="create-shell">
      <StepIndicator currentStep={currentStep} totalSteps={TOTAL} labels={STEPS} />

      {currentStep === 1 && <StepName onNext={goNext} />}
      {currentStep === 2 && <StepPhotos onNext={goNext} onBack={goBack} />}
      {currentStep === 3 && <StepMessage onNext={goNext} onBack={goBack} />}
      {currentStep === 4 && <StepPreview onBack={goBack} />}
    </div>
  );
}
