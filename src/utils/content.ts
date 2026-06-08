// Method hasText: Checks whether optional text contains visible content.
export function hasText(value?: string | null) {
  return Boolean(value?.trim());
}

// Method getTextItems: Removes empty strings so optional lists cannot render blank rows.
export function getTextItems(items?: string[] | null) {
  return items?.filter((item) => hasText(item)) ?? [];
}
