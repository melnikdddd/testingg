import { FormField } from '../../shared/types';
import { useDynamicGrid } from '../../hooks';
import { FC } from 'react';
import Grid from '@mui/material/Grid2';
import { FormFieldRenderer } from '../features';

interface Props {
  fields: FormField.Input[];
  onChange: (fieldKey: string, value: string) => void;
}

export const DynamicGrid: FC<Props> = (props) => {
  const { fields, onChange } = props;

  const { grid } = useDynamicGrid(fields);
  const maxCol = Math.max(...fields.map((f) => f.columnNumber), 0);

  return (
    <Grid container spacing={2}>
      {grid.map((row, rowIndex) => (
        <Grid size={12} key={rowIndex}>
          <Grid container spacing={2}>
            {row.map((field, colIndex) => (
              <Grid size={12 / maxCol || 12} key={colIndex}>
                {field && (
                  <FormFieldRenderer
                    field={field}
                    onChange={(value) => onChange(`${field.rowNumber}-${field.columnNumber}`, value)}
                  />
                )}
              </Grid>
            ))}
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
};
