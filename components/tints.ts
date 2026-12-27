// One colour per place, the same on its card and its page.
const TINTS = ["!bg-butter", "!bg-mint", "!bg-rose", "!bg-sky", "!bg-peach", "!bg-lilac"];
export const tint = (id: number) => TINTS[id % TINTS.length];
