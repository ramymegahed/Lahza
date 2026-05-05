interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
}

export default function StepIndicator({ currentStep, totalSteps, labels }: StepIndicatorProps) {
  return (
    <div className="step-indicator" aria-label={`Step ${currentStep} of ${totalSteps}`}>
      {labels.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <div key={label} style={{ display: 'contents' }}>
            {i > 0 && (
              <div className={`step-connector${isCompleted ? ' completed' : ''}`} />
            )}
            <div className={`step-node${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`}>
              <div className="step-circle">
                {isCompleted ? '✓' : stepNum}
              </div>
              <span className="step-label">{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
