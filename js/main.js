// Super Rabbit Boy — game loop, camera, robots, health, checkpoint, and finish.
//
// How to add the next power-ups (not in this level yet):
//
// 1. Vacuum
//    Add a pickup next to the jetpack in js/level.js.
//    When Rabbit Boy touches it, set player.hasVacuum = true.
//    Use a different key, such as KeyX. Do not use Space.
//    Space stays jump and jetpack.
//    While that key is held, defeat robots that are close to the player.
//
// 2. Flying saucer
//    Add another pickup in js/level.js.
//    When he touches it, set player.hasSaucer = true.
//    In js/player.js, in the "hold Space in the air" branch:
//    if hasSaucer is true, fly without checking fuel and do not lower flyTime.
//    The saucer is the unlimited flight. The jetpack still runs out and refills on the ground.

var SRB = SRB || {};

SRB.keys = {};
SRB.frame = 0;
SRB.mode = 'play';
SRB.cam = 0;
SRB.message = '';
SRB.messageT = 0;
SRB.spawn = { x: 56, y: SRB.GROUND_Y - SRB.PLAYER.h };
SRB.player = SRB.makePlayer(SRB.spawn.x, SRB.spawn.y);

SRB.overlap = function (a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
};

SRB.say = function (text) {
  SRB.message = text;
  SRB.messageT = 150;
};

SRB.respawn = function () {
  var player = SRB.player;
  player.x = SRB.spawn.x;
  player.y = SRB.spawn.y;
  player.vx = 0;
  player.vy = 0;
  player.health = 100;
  player.invuln = 70;
  player.flying = false;
  player.onGround = false;
  player.jumpBuffer = 0;
  if (player.hasJetpack) player.flyTime = SRB.PLAYER.maxFly;
  SRB.cam = Math.max(0, Math.min(SRB.WORLD_W - SRB.VIEW_W, player.x - 220));
};

SRB.update = function () {
  SRB.frame += 1;
  if (SRB.messageT > 0) {
    SRB.messageT -= 1;
    if (SRB.messageT === 0) SRB.message = '';
  }
  if (SRB.mode === 'won') {
    easeCamera();
    return;
  }

  var player = SRB.player;
  var level = SRB.level;
  var jumped = SRB.stepPlayer(player, SRB.keys);

  if (player.x < 0) player.x = 0;
  if (player.x + player.w > SRB.WORLD_W) player.x = SRB.WORLD_W - player.w;
  if (player.y < 0) {
    player.y = 0;
    if (player.vy < 0) player.vy = 0;
  }

  player.onGround = false;
  var prevBottom = player.y + player.h - player.vy;
  var landed = null;
  for (var i = 0; i < level.platforms.length; i++) {
    var platform = level.platforms[i];
    if (SRB.overlap(player, platform) && player.vy >= 0 && prevBottom <= platform.y + 12) {
      if (!landed || platform.y < landed.y) landed = platform;
    }
  }
  if (landed) {
    player.y = landed.y - player.h;
    player.vy = 0;
    player.onGround = true;
  }

  if (jumped) player.coyote = 0;
  else if (player.onGround) player.coyote = 7;
  else if (player.coyote > 0) player.coyote -= 1;

  if (player.hasJetpack && player.onGround && player.flyTime < SRB.PLAYER.maxFly) {
    player.flyTime = Math.min(SRB.PLAYER.maxFly, player.flyTime + 0.15);
  }
  if (player.invuln > 0) player.invuln -= 1;

  if (!level.jetpack.collected && SRB.overlap(player, level.jetpack)) {
    level.jetpack.collected = true;
    player.hasJetpack = true;
    player.flyTime = SRB.PLAYER.maxFly;
    SRB.say('Jetpack! Hold Space to fly. Land to refill.');
  }

  for (var r = 0; r < level.robots.length; r++) {
    var robot = level.robots[r];
    if (robot.defeated) continue;
    robot.x += robot.dir * robot.speed;
    if (robot.x < robot.minX) {
      robot.x = robot.minX;
      robot.dir = 1;
    } else if (robot.x > robot.maxX) {
      robot.x = robot.maxX;
      robot.dir = -1;
    }
    if (!SRB.overlap(player, robot)) continue;

    var feet = player.y + player.h;
    var stomped = player.vy > 0 && feet - player.vy <= robot.y + 14;
    if (stomped) {
      robot.defeated = true;
      player.vy = SRB.PLAYER.jump * 0.62;
      player.y = robot.y - player.h;
      SRB.say('Robot beaten!');
    } else if (player.invuln > 0) {
      player.x += (player.x < robot.x) ? -2 : 2;
    } else {
      hurt(robot);
    }
  }

  var flag = {
    x: level.checkpoint.x - 10,
    y: level.checkpoint.y - 140,
    w: 40,
    h: 140
  };
  if (!level.checkpoint.reached && SRB.overlap(player, flag)) {
    level.checkpoint.reached = true;
    SRB.spawn.x = level.checkpoint.x - 18;
    SRB.spawn.y = SRB.GROUND_Y - player.h;
    SRB.say('Checkpoint!');
  }

  if (SRB.overlap(player, level.goal)) SRB.mode = 'won';

  if (player.y > SRB.VIEW_H + 60) SRB.respawn();

  easeCamera();
};

function hurt(robot) {
  var player = SRB.player;
  player.health -= 10;
  if (player.health <= 0) {
    SRB.respawn();
    return;
  }
  player.invuln = 55;
  var fromLeft = player.x + player.w / 2 < robot.x + robot.w / 2;
  player.vx = fromLeft ? -6.5 : 6.5;
  player.vy = -6;
  player.x += fromLeft ? -16 : 16;
}

function easeCamera() {
  var player = SRB.player;
  var look = player.face === 1 ? 0.36 : 0.5;
  var target = player.x - SRB.VIEW_W * look;
  var maxCam = SRB.WORLD_W - SRB.VIEW_W;
  if (target < 0) target = 0;
  if (target > maxCam) target = maxCam;
  SRB.cam += (target - SRB.cam) * 0.15;
}

SRB.start = function () {
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var last = performance.now();
  var bank = 0;

  window.addEventListener('keydown', function (event) {
    if (event.code === 'ArrowLeft' || event.code === 'ArrowRight' || event.code === 'Space') {
      event.preventDefault();
    }
    if (event.repeat) return;
    SRB.keys[event.code] = true;
  });
  window.addEventListener('keyup', function (event) {
    SRB.keys[event.code] = false;
  });

  function frame(now) {
    bank += Math.min(32, now - last);
    last = now;
    while (bank >= 1000 / 60) {
      SRB.update();
      bank -= 1000 / 60;
    }
    SRB.draw(ctx);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};

SRB.start();
