// ISSUE 1: No input validation
// ISSUE 2: No JSDoc documentation
export const formatDate = (date: any) => {
  // ISSUE 3: No null/undefined check
  return date.toLocaleDateString();
};

// ISSUE 4: Using 'any' type
// ISSUE 5: No error handling
export const parseJSON = (str: any) => {
  return JSON.parse(str);
};

// ISSUE 6: Incomplete validation
// ISSUE 7: No comprehensive error messages
export const validateEmail = (email: string) => {
  if (!email) return false;
  // ISSUE 8: Regex is too simple, doesn't catch many valid emails
  return /^[^\s@]+@[^\s@]+$/.test(email);
};

// ISSUE 9: No memoization for expensive calculation
// ISSUE 10: Poor performance with large arrays
export const filterAndSort = (items: any[], filter: string) => {
  const filtered = items.filter(item => 
    item.name.toLowerCase().includes(filter.toLowerCase())
  );
  // ISSUE 11: Mutates original array
  filtered.sort((a, b) => a.name.localeCompare(b.name));
  return filtered;
};
