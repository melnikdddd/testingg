const apiUrl = process.env.REACT_APP_API_URL;

// export const fetchFormFields = async (): Promise<string[]> => {
//   try {
//     const response = await fetch(`${apiUrl}/form-fields`);
//
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//
//     return response.json();
//
//
//   } catch (error) {
//     console.error('Error fetching form fields:', error);
//
//     if (error instanceof Error) {
//       throw new Error(`Failed to fetch form fields: ${error.message}`);
//     }
//
//     throw new Error('Failed to fetch form fields: Unknown error');
//   }
// };

export const fetchFormFields = async (): Promise<string[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        '1;1;Email;TEXT_INPUT;',
        '1;2;Country;SELECT;USA,Canada,UK,Germany',
        '2;1;Full Name;TEXT_INPUT;',
      ]);
    }, 1000);
  });
};
