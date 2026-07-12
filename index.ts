import ONE_POINT_EIGHT_ITEMS from "./minecraft-data/data/pc/1.8/items.json" with { type: "json" };

type Data = {
  readonly "1.8": {
    readonly items: typeof ONE_POINT_EIGHT_ITEMS;
  };
};

/**
 * @example
 *
 * ```ts
 * import MCData from '@hypixelic/mc-data'
 *
 * const items = MCData['1.8'].items
 * ```
 */
const data: Data = {
  "1.8": {
    items: ONE_POINT_EIGHT_ITEMS,
  },
};

export default data;
