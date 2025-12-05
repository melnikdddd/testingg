import { Box, Skeleton } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { FC } from 'react';
import { FormFieldSkeleton } from './FormFieldSkeleton';

interface Props {
  rows?: number;
  columns?: number;
}

export const ElementDrawerSkeleton: FC<Props> = ({ rows = 3, columns = 2 }) => {
  const grid = Array.from({ length: rows }, () => Array(columns).fill(null));

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={2}>
        {grid.map((row, rowIndex) => (
          <Grid size={12} key={rowIndex}>
            <Grid container spacing={2}>
              {row.map((_, colIndex) => (
                <Grid size={12 / columns} key={colIndex}>
                  <FormFieldSkeleton />
                </Grid>
              ))}
            </Grid>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <Skeleton variant="rounded" width={120} height={42} />
      </Box>
    </Box>
  );
};
