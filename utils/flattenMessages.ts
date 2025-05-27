export function flattenMessages(
  nestedMessages: Record<string, any>,
  prefix = ''
): Record<string, string> {
  return Object.keys(nestedMessages).reduce(
    (acc, key) => {
      const value = nestedMessages[key];
      const prefixedKey = prefix ? `${prefix}.${key}` : key;

      if (typeof value === 'string') {
        acc[prefixedKey] = value;
      } else if (typeof value === 'object') {
        Object.assign(acc, flattenMessages(value, prefixedKey));
      }

      return acc;
    },
    {} as Record<string, string>
  );
}
