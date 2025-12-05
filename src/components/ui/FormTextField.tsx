import { TextField } from '@mui/material';
import { FC } from 'react';
import { FormField } from '../../shared/types';

interface Props {
  field: FormField.Input;
  onChange: (value: string) => void;
}

export const FormTextField: FC<Props> = (props: Props) => {
  const { field, onChange } = props;

  return (
    <TextField
      label={field.inputLabel}
      onChange={(e) => onChange(e.target.value)}
      placeholder={field.inputOptions}
      variant="outlined"
      fullWidth
    />
  );
};
