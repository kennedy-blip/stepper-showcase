import { useState, useCallback } from "react";
import { cn } from "./utils/cn";

// Types
type StepStatus = "pending" | "active" | "completed" | "error";
type Layout = "horizontal" | "vertical";

interface Step {
  id: number;
  title: string;
  description: string;
  status: StepStatus;
  icon?: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  layout?: Layout;
  onStepClick?: (stepId: number) => void;
}

// Icon components
const CheckIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const XIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const UserIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const FileIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const CreditCardIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);

const TruckIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const ClipboardIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
  </svg>
);

const getStepIcon = (index: number) => {
  const icons = [UserIcon, FileIcon, CreditCardIcon, TruckIcon, ClipboardIcon];
  const IconComponent = icons[index % icons.length];
  return <IconComponent />;
};

// Step Indicator Component
function StepIndicator({
  step,
  index,
  isClickable,
  onClick,
  layout,
}: {
  step: Step;
  index: number;
  isClickable: boolean;
  onClick: () => void;
  layout: Layout;
}) {
  const getStatusStyles = () => {
    switch (step.status) {
      case "completed":
        return "bg-emerald-500 border-emerald-500 text-white";
      case "error":
        return "bg-red-500 border-red-500 text-white animate-pulse";
      case "active":
        return "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200";
      default:
        return "bg-white border-slate-300 text-slate-400";
    }
  };

  const getConnectorStyles = () => {
    if (step.status === "completed") {
      return "bg-emerald-500";
    }
    return "bg-slate-200";
  };

  return (
    <div
      className={cn(
        "group flex items-center transition-all duration-500 ease-out",
        layout === "horizontal" ? "flex-row" : "flex-col"
      )}
    >
      {/* Step Circle */}
      <button
        onClick={onClick}
        disabled={!isClickable}
        className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all duration-300 ease-out",
          getStatusStyles(),
          isClickable && "cursor-pointer hover:scale-110 hover:shadow-xl",
          !isClickable && "cursor-default"
        )}
      >
        <span className="transition-all duration-300">
          {step.status === "completed" ? (
            <span className="animate-in zoom-in duration-300">
              <CheckIcon />
            </span>
          ) : step.status === "error" ? (
            <span className="animate-in zoom-in duration-300">
              <XIcon />
            </span>
          ) : (
            <span className={cn(step.status === "active" ? "opacity-100" : "opacity-70")}>
              {index + 1}
            </span>
          )}
        </span>
        
        {/* Ripple effect for active step */}
        {step.status === "active" && (
          <span className="absolute inset-0 rounded-full bg-indigo-400 opacity-30 animate-ping" />
        )}
      </button>

      {/* Connector Line */}
      {index < 4 && (
        <div
          className={cn(
            "transition-all duration-500 ease-out",
            layout === "horizontal"
              ? "mx-2 h-0.5 w-12 md:w-20"
              : "my-2 h-12 w-0.5 md:h-16"
          )}
        >
          <div
            className={cn(
              "h-full w-full transition-all duration-500 ease-out",
              getConnectorStyles(),
              step.status === "completed" ? "scale-x-100" : "scale-x-0",
              layout === "vertical" && "scale-x-100 scale-y-0",
              layout === "vertical" && step.status === "completed" && "scale-y-100"
            )}
          />
        </div>
      )}

      {/* Step Label */}
      <div
        className={cn(
          "transition-all duration-300",
          layout === "horizontal" ? "ml-3" : "mt-2 text-center"
        )}
      >
        <p
          className={cn(
            "text-sm font-medium transition-colors duration-300",
            step.status === "active"
              ? "text-indigo-600"
              : step.status === "completed"
              ? "text-emerald-600"
              : step.status === "error"
              ? "text-red-600"
              : "text-slate-500"
          )}
        >
          {step.title}
        </p>
        <p
          className={cn(
            "text-xs transition-all duration-300",
            step.status === "active" || step.status === "completed"
              ? "opacity-100"
              : "opacity-0",
            layout === "horizontal" ? "hidden md:block" : "mt-1"
          )}
        >
          {step.description}
        </p>
      </div>
    </div>
  );
}

// Stepper Component
function Stepper({ steps, currentStep, layout = "horizontal", onStepClick }: StepperProps) {
  return (
    <div
      className={cn(
        "w-full p-4 md:p-6",
        layout === "horizontal" ? "overflow-x-auto" : ""
      )}
    >
      <div
        className={cn(
          "flex transition-all duration-500 ease-out",
          layout === "horizontal" ? "flex-row items-start" : "flex-col items-center"
        )}
      >
        {steps.map((step, index) => (
          <StepIndicator
            key={step.id}
            step={step}
            index={index}
            isClickable={index <= currentStep || steps.slice(0, index).every((s) => s.status === "completed")}
            onClick={() => onStepClick?.(step.id)}
            layout={layout}
          />
        ))}
      </div>
    </div>
  );
}

// Progress Bar Component
function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-200">
      <div
        className="absolute left-0 top-0 h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-700 ease-out"
        style={{ width: `${progress}%` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
    </div>
  );
}

// Main App Component
export function App() {
  const [layout, setLayout] = useState<Layout>("horizontal");
  const [currentStep, setCurrentStep] = useState(0);
  const [errorStep, setErrorStep] = useState<number | null>(null);

  const initialSteps: Step[] = [
    { id: 1, title: "Account", description: "Create your account", status: "pending" },
    { id: 2, title: "Profile", description: "Complete your profile", status: "pending" },
    { id: 3, title: "Payment", description: "Add payment method", status: "pending" },
    { id: 4, title: "Shipping", description: "Enter shipping details", status: "pending" },
    { id: 5, title: "Review", description: "Review and confirm", status: "pending" },
  ];

  const [steps, setSteps] = useState<Step[]>(initialSteps);

  // Update step statuses based on current step
  const updateStepStatuses = useCallback(
    (newCurrentStep: number) => {
      setSteps((prev) =>
        prev.map((step, index) => {
          if (index < newCurrentStep) {
            return { ...step, status: "completed" as StepStatus };
          } else if (index === newCurrentStep) {
            return { ...step, status: errorStep === index ? "error" : ("active" as StepStatus) };
          } else {
            return { ...step, status: "pending" as StepStatus };
          }
        })
      );
    },
    [errorStep]
  );

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      updateStepStatuses(newStep);
      setErrorStep(null);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      const newStep = currentStep - 1;
      setCurrentStep(newStep);
      updateStepStatuses(newStep);
      setErrorStep(null);
    }
  };

  const handleStepClick = (stepId: number) => {
    const stepIndex = steps.findIndex((s) => s.id === stepId);
    // Allow clicking on completed steps or the current step
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
      updateStepStatuses(stepIndex);
      setErrorStep(null);
    }
  };

  const handleSimulateError = () => {
    setErrorStep(currentStep);
    updateStepStatuses(currentStep);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setErrorStep(null);
    setSteps(initialSteps.map((s) => ({ ...s, status: "pending" as StepStatus })));
    updateStepStatuses(0);
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Stepper Showcase
          </h1>
          <p className="text-slate-500 text-sm md:text-base">
            Interactive multi-step form with progress indication and animations
          </p>
        </div>

        {/* Layout Toggle */}
        <div className="flex justify-center gap-2">
          <button
            onClick={() => setLayout("horizontal")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
              layout === "horizontal"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            )}
          >
            Horizontal
          </button>
          <button
            onClick={() => setLayout("vertical")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
              layout === "vertical"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            )}
          >
            Vertical
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-4">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Stepper Container */}
        <div
          className={cn(
            "bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden transition-all duration-500",
            layout === "vertical" ? "max-w-md mx-auto" : ""
          )}
        >
          <Stepper
            steps={steps}
            currentStep={currentStep}
            layout={layout}
            onStepClick={handleStepClick}
          />

          {/* Step Content */}
          <div className="p-6 md:p-8 border-t border-slate-100">
            <div className="text-center space-y-4">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200">
                {getStepIcon(currentStep)}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">{steps[currentStep].title}</h2>
                <p className="text-slate-500 text-sm mt-1">{steps[currentStep].description}</p>
              </div>
              
              {errorStep === currentStep && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm animate-in slide-in-from-top-2 duration-300">
                  <p className="font-medium">Validation Error</p>
                  <p>Please fix the error before continuing.</p>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className={cn(
                  "px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-300",
                  currentStep === 0
                    ? "opacity-50 cursor-not-allowed bg-slate-100 text-slate-400"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                )}
              >
                Previous
              </button>

              <div className="flex gap-2">
                {currentStep < steps.length - 1 && (
                  <button
                    onClick={handleSimulateError}
                    className="px-4 py-2.5 rounded-lg font-medium text-sm bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-all duration-300"
                  >
                    Simulate Error
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={currentStep === steps.length - 1 || errorStep === currentStep}
                  className={cn(
                    "px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-300",
                    currentStep === steps.length - 1 || errorStep === currentStep
                      ? "opacity-50 cursor-not-allowed bg-slate-100 text-slate-400"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 hover:scale-105"
                  )}
                >
                  {currentStep === steps.length - 1 ? "Complete" : "Next"}
                </button>
              </div>
            </div>

            {/* Reset Button */}
            <div className="flex justify-center mt-4">
              <button
                onClick={handleReset}
                className="text-sm text-slate-400 hover:text-slate-600 transition-colors duration-300"
              >
                Reset Stepper
              </button>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
          {[
            { title: "Progress Bar", desc: "Visual progress indicator" },
            { title: "Step Validation", desc: "Error states & handling" },
            { title: "Icon States", desc: "Dynamic step icons" },
            { title: "Animations", desc: "Smooth transitions" },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur rounded-xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="font-semibold text-slate-800 text-sm">{feature.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
