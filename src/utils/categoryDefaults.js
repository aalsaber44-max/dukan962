/** Apply presentation defaults without mutating Firestore documents.
 * @param {import('../types/furniture').Category[]} categories
 * @param {import('../types/furniture').Category[]} defaults
 * @returns {import('../types/furniture').Category[]}
 */
export const applyCategoryDefaults = (categories, defaults) => {
  const defaultById = new Map(defaults.map((category) => [category.id, category]));
  const source = categories.length === 0 ? defaults : categories;

  return source
    .map((category) => ({ ...defaultById.get(category.id), ...category }))
    .filter((category) => category.isActive)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
};
