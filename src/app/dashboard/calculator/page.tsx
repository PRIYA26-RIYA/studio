import GpaCalculator from "./_components/gpa-calculator";

export default function CalculatorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">GPA / CGPA Calculator</h1>
        <p className="text-muted-foreground">
          Plan your courses and predict your academic performance.
        </p>
      </div>

      <GpaCalculator />
    </div>
  );
}
