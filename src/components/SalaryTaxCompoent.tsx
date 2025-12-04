import { useState } from "react";

interface SalaryTaxComponentProps {
  salary: number;
}

const SalaryTaxComponent = ({ salary }: SalaryTaxComponentProps) => {
  const [isFiler, setIsFiler] = useState<boolean>(false);

  const toggleFilerStatus = () => setIsFiler(!isFiler);

  // dynamic tax rate
  const taxRate = isFiler ? 0.10 : 0.20;
  const salaryAfterTax = salary - salary * taxRate;

  return (
    <div className="min-h-1/2 min-w-1/2 bg-gray-100 p-6 rounded-xl shadow-md space-y-3">
      <h1 className="text-2xl font-bold">Toggle Practice</h1>

      <h2 className="text-lg">
        <strong>Salary:</strong> {salary}
      </h2>

      <p className="text-md font-semibold">
        Status:{" "}
        <span className={isFiler ? "text-green-600" : "text-red-600"}>
          {isFiler ? "Filer" : "Non-Filer"}
        </span>
      </p>

      <p className="text-md">
        <strong>Salary After {taxRate * 100}% Tax:</strong>{" "}
        {salaryAfterTax}
      </p>

      <button
        onClick={toggleFilerStatus}
        className="bg-blue-600 px-4 py-2 rounded-lg text-white font-semibold hover:bg-blue-700 transition-all"
      >
        Change Status
      </button>
    </div>
  );
};

export default SalaryTaxComponent;
