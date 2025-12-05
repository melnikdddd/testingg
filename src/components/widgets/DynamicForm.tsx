import { Alert, Box, Button } from '@mui/material';
import { FC, useCallback, useState } from 'react';
import { FormField } from '../../shared/types';
import { DynamicGrid } from './DynamicGrid';

interface Props {
  fields: FormField.Input[];
}

export const DynamicForm: FC<Props> = ({ fields }) => {
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFieldChange = useCallback(
    (fieldKey: string, value: string) => {
      setFormValues((prev) => ({
        ...prev,
        [fieldKey]: value,
      }));
    },
    [formValues]
  );

  const handleSubmit = () => {
    console.log('Form submitted:', formValues);
    setShowSuccess(true);
    alert(JSON.stringify(formValues, null, 2));
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <Box sx={{ p: 3 }}>
      {showSuccess && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Form submitted successfully!
        </Alert>
      )}

      <DynamicGrid fields={fields} onChange={handleFieldChange} />

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};
