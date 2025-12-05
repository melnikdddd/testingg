import { FormField } from '../shared/types';
import { useEffect, useState } from 'react';

//#FLOW
// 1) отримуємо з пропсів паршені поля
// 2) для розуміння розміру GRID - отримуємо максимальний col + row
// 3) створюємо порожній GRID з null
// 4) заповнюємо його за допомогою полів rowNumber, columnNumber
// 5) на виході отримуємо двухмірний массив для row та col

export type DynamicGrid = (FormField.Input | null)[][];

export const useDynamicGrid = (fields: FormField.Input[]) => {
  const [grid, setGrid] = useState<DynamicGrid>([]);

  useEffect(() => {
    const [maxRow, maxCol] = getGridSize();
    const emptyGrid = createEmptyGrid(maxRow, maxCol);
    const filledGrid = getFilledGrid(fields, emptyGrid);
    setGrid(filledGrid);
  }, [fields]);

  const getGridSize = () => {
    const maxRow = Math.max(...fields.map((field) => field.rowNumber), 0);
    const maxCol = Math.max(...fields.map((field) => field.columnNumber), 0);
    return [maxRow, maxCol];
  };

  const getFilledGrid = (fields: FormField.Input[], emptyGrid: DynamicGrid) => {
    const filledGrid = emptyGrid.map((row) => [...row]);
    fields.forEach((field) => {
      filledGrid[field.rowNumber][field.columnNumber] = field;
    });
    return filledGrid;
  };

  const createEmptyGrid = (maxRow: number, maxCol: number): DynamicGrid => {
    return Array.from({ length: maxRow + 1 }, () => Array(maxCol + 1).fill(null));
  };

  return {
    grid,
  };
};
