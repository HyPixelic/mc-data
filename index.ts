import ONE_POINT_EIGHT_ITEMS from "./minecraft-data/data/pc/1.8/items.json" with { type: "json" };

/**
 *
 * @example
 *
 * ```ts
 * import MCData from '@hypixelic/mc-data'
 *
 * const items = MCData['1.8'].items
 * ```
 */
const data = {
  "1.8": {
    items: ONE_POINT_EIGHT_ITEMS,
  },
};

export default data;
