import { Alert, Box } from '@mui/material';
import { FC } from 'react';
import { DynamicForm } from './DynamicForm';
import { ElementDrawerSkeleton } from '../skeletons';
import { useElementDrawer } from '../../hooks';

export const ElementDrawer: FC = () => {
  const { fields, loading, error } = useElementDrawer();

  if (loading) {
    return <ElementDrawerSkeleton rows={3} columns={3} />;
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return <DynamicForm fields={fields} />;
};
