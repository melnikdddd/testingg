import { useEffect, useState } from 'react';
import { FormField } from '../shared/types';
import { fetchFormFields } from '../api';
import { parseFormField } from '../shared/utils';

interface UseElementDrawerResult {
  fields: FormField.Input[];
  loading: boolean;
  error: string | null;
}

export const useElementDrawer = (): UseElementDrawerResult => {
  const [fields, setFields] = useState<FormField.Input[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFields = async () => {
      try {
        setLoading(true);
        setError(null);

        const rawData = await fetchFormFields();
        const parsedFields = rawData.map((line) => parseFormField(line));

        setFields(parsedFields);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load form fields';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    loadFields();
  }, []);

  return { fields, loading, error };
};
