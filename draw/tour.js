// Ways of the camera past a drawing. t: 0 to 1, and at 1 the camera is back where it began, so it can go on without a jump. Gives degrees around and degrees up, added to the first look
const wave = t => (1 - Math.cos(2 * Math.PI * t)) / 2;
// once around, higher on the far side
export const around = Object.assign(t => [360 * t, 14 * wave(t)], { up: 14, all: true });
// to one side, to the other and back: for what stands before a wall
export const past = (side = 42, up = 10) => Object.assign(t => [side * Math.sin(2 * Math.PI * t), up * wave(t)], { up });
