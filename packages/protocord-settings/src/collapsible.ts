import type { APICollapsibleComponent, APICollapsibleItem, APIMessageComponent } from "discord.js";

// Textile's discord.js predates ComponentType.Collapsible.
const COLLAPSIBLE = 24;

/** Build a native Components V2 group. Each reader expands items independently. */
export function collapsible(...items: APICollapsibleItem[]): APICollapsibleComponent {
  if (items.length < 1 || items.length > 10) {
    throw new RangeError("A collapsible needs 1 to 10 items.");
  }
  for (const { label, description, components } of items) {
    if (!label || label.length > 100 || description === "" || (description?.length ?? 0) > 100) {
      throw new RangeError("Collapsible labels and descriptions need 1 to 100 characters.");
    }
    if (!components.length) {
      throw new RangeError("A collapsible item needs at least one child component.");
    }
  }
  const group = { type: COLLAPSIBLE, items } as const;
  if (countComponentTree(group) > 40) {
    throw new RangeError("A collapsible exceeds Discord’s 40 component message limit.");
  }
  return group;
}

/** Counts child controls and accessories. The item wrappers themselves are free. */
export function countComponentTree(component: APIMessageComponent): number {
  let count = 1;
  if ("components" in component) {
    for (const child of component.components) count += countComponentTree(child);
  }
  if ("accessory" in component) count += countComponentTree(component.accessory);
  if (component.type === COLLAPSIBLE || "groups" in component) {
    const groups = component.type === COLLAPSIBLE ? component.items : component.groups;
    for (const group of groups) {
      for (const child of group.components) count += countComponentTree(child);
    }
  }
  return count;
}
