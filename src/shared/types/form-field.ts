export namespace FormField {
  export type Input = {
    rowNumber: number;
    columnNumber: number;
    inputLabel: string;
    inputType: InputType;
    inputOptions?: string;
  };

  export type InputType = 'SELECT' | 'TEXT_INPUT';
}
