// One colour per place, the same on its card and its page. See-through, so the glass stays glass.
const TINTS = ["!bg-butter/55", "!bg-mint/55", "!bg-rose/55", "!bg-sky/55", "!bg-peach/55", "!bg-lilac/55"];
export const tint = (id: number) => TINTS[id % TINTS.length];
