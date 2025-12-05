import { FC, useState } from 'react';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { FormField } from '../../shared/types';

interface Props {
  field: FormField.Input;
  onChange: (value: string) => void;
}

export const FormSelect: FC<Props> = (props) => {
  const { field, onChange } = props;
  const [value, setValue] = useState('');

  const options = field.inputOptions
    ? field.inputOptions.split(',').map((option) => option.trim())
    : [];

  const handleChange = (newValue: string) => {
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <FormControl fullWidth>
      <InputLabel>{field.inputLabel}</InputLabel>
      <Select
        value={value}
        label={field.inputLabel}
        onChange={(e) => handleChange(e.target.value)}
        variant="outlined"
      >
        {options.map((option, index) => (
          <MenuItem key={index} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
