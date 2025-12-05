import { Box, Skeleton } from '@mui/material';
import { FC } from 'react';

export const FormFieldSkeleton: FC = () => {
  return (
    <Box>
      <Skeleton variant="text" width="40%" height={20} sx={{ mb: 1 }} />
      <Skeleton variant="rounded" width="100%" height={56} />
    </Box>
  );
};
