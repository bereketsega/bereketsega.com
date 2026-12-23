/**
 * Adds an `id` entry to each object in a list, starting from 1.
 *
 * @param items - An array of objects to which `id` will be added.
 * @returns A new array of objects with `id` assigned.
 */
export function addIdToObjects(items: object[]): object[] {
    return items.map((item, index) => ({
        ...item,
        id: (index + 1).toString(),
    }));
}
