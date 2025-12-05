import { FormField } from '../../shared/types';
import { FormSelect, FormTextField } from '../ui';

interface FormFieldRendererProps {
  field: FormField.Input;
  onChange: (value: string) => void;
}

export const FormFieldRenderer = ({ field, onChange }: FormFieldRendererProps) => {
  const { inputLabel, inputType, inputOptions } = field;

  if (inputType === 'TEXT_INPUT') {
    return <FormTextField field={field} onChange={onChange} />;
  }

  if (inputType === 'SELECT' && inputOptions) {
    const options = inputOptions.split(',').map((opt) => opt.trim());

    return <FormSelect field={field} onChange={onChange} />;
  }

  return null;
};
