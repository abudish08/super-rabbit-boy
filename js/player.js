// Rabbit Boy's running, jumping, and jetpack.
// Space still does both jobs: press to jump, hold in the air to fly.

var SRB = SRB || {};

SRB.PLAYER = {
  w: 36,
  h: 48,
  maxFly: 20,
  jump: -12.2,
  fly: -5.2,
  gravityUp: 0.5,
  gravityDown: 0.86,
  maxFall: 13,
  maxRun: 4.5,
  accel: 1.05,
  airAccel: 0.5,
  groundFriction: 0.58,
  airFriction: 0.985
};

SRB.makePlayer = function (x, y) {
  var size = SRB.PLAYER;
  return {
    x: x,
    y: y,
    w: size.w,
    h: size.h,
    vx: 0,
    vy: 0,
    face: 1,
    onGround: false,
    coyote: 0,
    jumpBuffer: 0,
    hasJetpack: false,
    flyTime: 0,
    flying: false,
    health: 100,
    invuln: 0,
    _space: false
  };
};

// Moves Rabbit Boy for one frame. Landing on platforms happens afterwards.
SRB.stepPlayer = function (player, keys) {
  var C = SRB.PLAYER;
  var space = !!keys.Space;
  var pressed = space && !player._space;

  if (pressed) player.jumpBuffer = 8;
  else if (player.jumpBuffer > 0) player.jumpBuffer -= 1;

  var accel = player.onGround ? C.accel : C.airAccel;
  if (keys.ArrowLeft && !keys.ArrowRight) {
    player.vx -= accel;
    player.face = -1;
  } else if (keys.ArrowRight && !keys.ArrowLeft) {
    player.vx += accel;
    player.face = 1;
  } else if (player.onGround) {
    player.vx *= C.groundFriction;
    if (Math.abs(player.vx) < 0.3) player.vx = 0;
  } else {
    player.vx *= C.airFriction;
  }

  if (player.vx > C.maxRun) player.vx = C.maxRun;
  if (player.vx < -C.maxRun) player.vx = -C.maxRun;

  var canJump = player.onGround || player.coyote > 0;
  var jumped = false;

  if (player.jumpBuffer > 0 && canJump) {
    player.vy = C.jump;
    player.onGround = false;
    player.coyote = 0;
    player.jumpBuffer = 0;
    player.flying = false;
    jumped = true;
  } else if (space && player.hasJetpack && player.flyTime > 0 && !player.onGround) {
    player.vy = C.fly;
    player.flyTime = Math.max(0, player.flyTime - 1 / 60);
    player.flying = true;
  } else if (space && player.hasJetpack && player.flyTime > 0 && player.onGround) {
    // Still holding Space after a landing: lift off again instead of standing.
    player.vy = C.fly;
    player.flyTime = Math.max(0, player.flyTime - 1 / 60);
    player.onGround = false;
    player.flying = true;
  } else {
    player.flying = false;
    // A tap clamps the rise once. Holding Space keeps the full jump.
    if (!space && player.vy < -7) player.vy = -7;
  }

  player.vy += (player.flying || player.vy < 0) ? C.gravityUp : C.gravityDown;
  if (player.vy > C.maxFall) player.vy = C.maxFall;

  player.x += player.vx;
  player.y += player.vy;
  player._space = space;
  return jumped;
};
