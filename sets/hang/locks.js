// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('hook', 'Hook and wedge', 'Hang and wedge', 'The hook hangs in the slot of the plate. The wedge fills the gap between post and beam, and presses the hook against the end of its slot. To open: one blow from below, wedge out, lift the beam, swing it away.', () => {
    const t = y => 35 + (15 / 140) * y, up = [[0.5, 0.75, [0, 110, 0]], [0.75, 1, [260, 0, 0]]];
    const slots = [], c = [-170, -120, -45, 45, 120, 170]; // four slots, 45 to 120 from the middle, 52 wide
    slots.push(box(-45, 45, -36, 0, -45, 45)); for (const s of [-1, 1]) { const a = s < 0 ? [-170, -120] : [120, 170], b = s < 0 ? [-120, -45] : [45, 120]; slots.push(box(...a, -36, 0, -170, 170), box(-120, 120, -36, 0, ...a)); for (const q of [[-120, -45], [45, 120]]) slots.push(box(...b, -36, 0, ...q)); for (const q of [[-45, -26], [26, 45]]) slots.push(box(...b, -36, 0, ...q), box(...q, -36, 0, ...b)); }
    return [part('Plate', slots), part('Post', [box(-45, 45, -300, -36, -45, 45)], [], S), part('Post', [box(-45, 45, 0, 300, -45, 45)], [], S),
      part('Beam', [prism('z', -22.5, 22.5, [80, 0], [420, 0], [420, 140], [95, 140]), box(80, 120, -60, 0, -22.5, 22.5)], up, { short: true, extra: 1 }),
      part('Wedge', [prism('z', -25, 25, [45, -60], [45 + t(-60), -60], [95, 140], [45, 140])], [[0, 0.3, [0, 270, 0]], [0.3, 0.5, [0, 0, 220]]])]; }, { own: 'The hook (40 along the beam, 60 deep) and the slot (45 to 120 from the middle of the post) are a guess, because their sizes are not decided. Four slots, not eight: eight would nearly cut the plate apart.' }),
]);
