// Level 1. Numbers are pixels: x from the left, y from the top.
// To add a platform or a robot, copy one line and change the numbers.
// The next level can be a second object like this one.

var SRB = SRB || {};

SRB.VIEW_W = 900;
SRB.VIEW_H = 500;
SRB.WORLD_W = 3300;
SRB.GROUND_Y = 420;

SRB.level = {
  platforms: [
    { x: 0, y: 420, w: 620, h: 80 },
    { x: 720, y: 420, w: 520, h: 80 },
    { x: 960, y: 332, w: 160, h: 22 },
    { x: 1140, y: 258, w: 180, h: 22 },
    { x: 1580, y: 420, w: 460, h: 80 },
    { x: 2160, y: 420, w: 280, h: 80 },
    { x: 2340, y: 300, w: 180, h: 22 },
    { x: 2560, y: 420, w: 740, h: 80 }
  ],
  robots: [
    { x: 320, y: 380, w: 40, h: 40, minX: 220, maxX: 430, dir: 1, speed: 0.75, defeated: false },
    { x: 520, y: 380, w: 40, h: 40, minX: 460, maxX: 570, dir: -1, speed: 0.7, defeated: false },
    { x: 840, y: 380, w: 40, h: 40, minX: 750, maxX: 1080, dir: 1, speed: 0.8, defeated: false },
    { x: 1000, y: 292, w: 40, h: 40, minX: 970, maxX: 1070, dir: -1, speed: 0.65, defeated: false },
    { x: 2220, y: 380, w: 40, h: 40, minX: 2180, maxX: 2380, dir: 1, speed: 0.75, defeated: false },
    { x: 2400, y: 260, w: 40, h: 40, minX: 2350, maxX: 2470, dir: -1, speed: 0.65, defeated: false },
    { x: 2680, y: 380, w: 40, h: 40, minX: 2580, maxX: 2880, dir: 1, speed: 0.8, defeated: false }
  ],
  jetpack: { x: 1210, y: 222, w: 36, h: 36, baseY: 222, collected: false },
  checkpoint: { x: 1760, y: 420, reached: false },
  goal: { x: 3060, y: 280, w: 88, h: 140 },
  clouds: [
    { x: 140, y: 46 },
    { x: 620, y: 84 },
    { x: 1180, y: 38 },
    { x: 1760, y: 76 },
    { x: 2380, y: 42 },
    { x: 3000, y: 88 }
  ],
  hills: [
    { x: 80, y: 300, w: 320 },
    { x: 780, y: 280, w: 420 },
    { x: 1500, y: 310, w: 360 },
    { x: 2200, y: 270, w: 480 },
    { x: 2900, y: 300, w: 360 }
  ]
};
