import { FormField } from '../types';

const VALID_INPUT_TYPES: FormField.InputType[] = ['SELECT', 'TEXT_INPUT'];

const isValidInputType = (value: string): value is FormField.InputType => {
  return VALID_INPUT_TYPES.includes(value as FormField.InputType);
};

const validateFormField = (formField: FormField.Input): void => {
  if (isNaN(formField.rowNumber) || formField.rowNumber < 1) {
    throw new Error('rowNumber must be a valid positive number');
  }

  if (isNaN(formField.columnNumber) || formField.columnNumber < 1) {
    throw new Error('columnNumber must be a valid positive number');
  }

  if (formField.inputLabel.trim() === '') {
    throw new Error('inputLabel must be a non-empty string');
  }
};

export const parseFormField = (line: string): FormField.Input => {
  const parts = line.split(';');

  if (parts.length < 4) {
    throw new Error(
      'Line must contain at least 4 parts: rowNumber;columnNumber;inputLabel;inputType;[inputOptions]'
    );
  }

  const [rowNumberStr, columnNumberStr, inputLabel, inputType, inputOptions] = parts;

  const rowNumber = Number(rowNumberStr);
  const columnNumber = Number(columnNumberStr);

  if (!isValidInputType(inputType)) {
    throw new Error(
      `Invalid inputType: ${inputType}. Must be one of: ${VALID_INPUT_TYPES.join(', ')}`
    );
  }

  const formField: FormField.Input = {
    rowNumber,
    columnNumber,
    inputLabel,
    inputType,
    inputOptions: inputOptions || undefined,
  };

  validateFormField(formField);

  return formField;
};
