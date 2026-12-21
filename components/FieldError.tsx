import { FieldError as RHFFieldError } from "react-hook-form";

interface FieldErrorProps {
  id: string;
  error?: RHFFieldError;
}

const FieldError: React.FC<FieldErrorProps> = ({ id, error }) => {
  if (!error?.message) return null;
  return (
    <p id={id} role="alert" className="text-xs text-red-600 mt-1">
      {String(error.message)}
    </p>
  );
};
export default FieldError;
