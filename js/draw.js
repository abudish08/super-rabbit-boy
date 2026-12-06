// Blocky pixel art, drawn with rectangles so there are no image files to load.
// Super Rabbit Boy: pink robot bunny, silver ear tips, big rectangular eyes.
// Robots: gray bodies, red eyes, red feet.

var SRB = SRB || {};

SRB.draw = function (ctx) {
  var level = SRB.level;
  var player = SRB.player;
  var cam = SRB.cam;

  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#7ec8f8';
  ctx.fillRect(0, 0, SRB.VIEW_W, SRB.VIEW_H);

  drawSun(ctx);
  drawHills(ctx, level.hills, cam);
  drawClouds(ctx, level.clouds, cam);

  for (var i = 0; i < level.platforms.length; i++) {
    drawPlatform(ctx, level.platforms[i], cam);
  }
  drawFinishCarpet(ctx, cam);

  if (!level.jetpack.collected) drawJetpackItem(ctx, level.jetpack, cam);
  drawCheckpoint(ctx, level.checkpoint, cam);
  drawGoal(ctx, level.goal, cam);

  for (var r = 0; r < level.robots.length; r++) {
    if (!level.robots[r].defeated) drawRobot(ctx, level.robots[r], cam);
  }

  drawRabbit(ctx, player, cam);
  drawHud(ctx, player);

  if (SRB.message) drawNote(ctx, SRB.message);
  if (SRB.mode === 'won') drawWin(ctx);
};

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawSun(ctx) {
  px(ctx, 790, 26, 68, 68, '#ffe56a');
  px(ctx, 802, 38, 44, 44, '#fff4b0');
}

function drawHills(ctx, hills, cam) {
  ctx.fillStyle = '#63b8ea';
  for (var i = 0; i < hills.length; i++) {
    var hill = hills[i];
    var x = Math.round(hill.x - cam * 0.25);
    ctx.fillRect(x, hill.y, hill.w, 40);
    ctx.fillRect(x + 24, hill.y - 28, hill.w - 70, 28);
  }
}

function drawClouds(ctx, clouds, cam) {
  for (var i = 0; i < clouds.length; i++) {
    var cloud = clouds[i];
    var x = Math.round(cloud.x - cam * 0.45);
    var y = cloud.y;
    px(ctx, x, y, 54, 22, '#ffffff');
    px(ctx, x + 16, y - 14, 36, 18, '#ffffff');
    px(ctx, x + 40, y + 4, 28, 16, '#ffffff');
  }
}

function drawPlatform(ctx, platform, cam) {
  var x = Math.round(platform.x - cam);
  var y = platform.y;
  var ground = platform.y >= SRB.GROUND_Y;
  px(ctx, x, y, platform.w, platform.h, ground ? '#c4844a' : '#9a6234');
  px(ctx, x, y, platform.w, ground ? 16 : 10, '#2f9e3a');
  px(ctx, x, y, platform.w, 6, '#8cf06a');
  px(ctx, x, y + (ground ? 16 : 10), platform.w, 4, ground ? '#a56b38' : '#7a4e28');
}

function drawFinishCarpet(ctx, cam) {
  var x = Math.round(2960 - cam);
  px(ctx, x, 414, 340, 6, '#ffe56a');
  for (var i = 0; i < 8; i++) {
    px(ctx, x + 16 + i * 40, 408, 16, 6, '#ff9f1c');
  }
}

function drawJetpackItem(ctx, item, cam) {
  var bob = Math.sin(SRB.frame / 18) * 3;
  var x = Math.round(item.x - cam);
  var y = Math.round(item.baseY + bob);
  item.y = item.baseY + bob;
  px(ctx, x, y + 2, 12, 26, '#9aa3af');
  px(ctx, x + 24, y + 2, 12, 26, '#9aa3af');
  px(ctx, x + 10, y + 6, 16, 18, '#e23b3b');
  px(ctx, x + 2, y, 8, 6, '#f4f7fb');
  px(ctx, x + 26, y, 8, 6, '#f4f7fb');
  px(ctx, x + 2, y + 28, 8, 8, '#ffd23f');
  px(ctx, x + 26, y + 28, 8, 8, '#ffd23f');
  px(ctx, x + 4, y + 34, 4, 6, '#ff9f1c');
  px(ctx, x + 28, y + 34, 4, 6, '#ff9f1c');
}

function drawCheckpoint(ctx, flag, cam) {
  var x = Math.round(flag.x - cam);
  px(ctx, x, 292, 8, 128, '#f4f7fb');
  px(ctx, x - 8, 408, 24, 12, '#5c6570');
  px(ctx, x + 8, 300, 28, 20, flag.reached ? '#2ebd4f' : '#e23b3b');
  px(ctx, x + 8, 312, 28, 4, flag.reached ? '#8cf06a' : '#ffd0d0');
}

function drawGoal(ctx, goal, cam) {
  var x = Math.round(goal.x - cam);
  px(ctx, x - 28, 300, 28, 120, '#f0d39a');
  px(ctx, x + goal.w, 300, 28, 120, '#f0d39a');
  px(ctx, x - 28, 276, goal.w + 56, 28, '#ffe56a');
  px(ctx, x - 16, 260, goal.w + 32, 18, '#e23b3b');
  ctx.fillStyle = '#fff8e8';
  ctx.font = '700 14px Trebuchet MS, Arial';
  ctx.textAlign = 'center';
  ctx.fillText('FINISH', x + goal.w / 2, 274);
}

function drawRobot(ctx, robot, cam) {
  var x = Math.round(robot.x - cam);
  var y = Math.round(robot.y);
  var step = Math.floor(SRB.frame / 10) % 2;
  px(ctx, x + 16, y - 10, 6, 10, '#d5dbe3');
  px(ctx, x + 14, y - 14, 10, 6, '#e23b3b');
  px(ctx, x + 2, y, 36, 14, '#6d7682');
  px(ctx, x + 6, y + 3, 28, 8, '#e23b3b');
  px(ctx, x + 8, y + 5, 8, 5, '#fff4f4');
  px(ctx, x + 24, y + 5, 8, 5, '#fff4f4');
  px(ctx, x, y + 12, 40, 20, '#8e96a3');
  px(ctx, x + 4, y + 16, 32, 6, '#5c6570');
  px(ctx, x + 16, y + 18, 8, 4, '#e23b3b');
  px(ctx, x + 2, y + 32, 14, 8, '#e23b3b');
  px(ctx, x + 24, y + 32, 14, 8, '#e23b3b');
  if (step) {
    px(ctx, x - 4, y + 16, 6, 10, '#6d7682');
    px(ctx, x + 38, y + 20, 6, 10, '#6d7682');
  } else {
    px(ctx, x - 4, y + 20, 6, 10, '#6d7682');
    px(ctx, x + 38, y + 16, 6, 10, '#6d7682');
  }
}

function drawRabbit(ctx, player, cam) {
  if (player.invuln > 0 && Math.floor(player.invuln / 4) % 2 === 0) return;

  var x = Math.round(player.x - cam);
  var y = Math.round(player.y);
  ctx.save();
  ctx.translate(x + player.w / 2, y);
  ctx.scale(player.face, 1);
  ctx.translate(-player.w / 2, 0);

  // Ears and silver tips sit above the body.
  px(ctx, 4, -24, 10, 28, '#ff5fa2');
  px(ctx, 22, -24, 10, 28, '#ff5fa2');
  px(ctx, 4, -24, 10, 10, '#c5ccd6');
  px(ctx, 22, -24, 10, 10, '#c5ccd6');
  px(ctx, 6, -22, 4, 4, '#f4f7fb');
  px(ctx, 24, -22, 4, 4, '#f4f7fb');

  // Head and the big rectangular eyes.
  px(ctx, 0, 0, 36, 22, '#ff5fa2');
  px(ctx, 4, 4, 13, 12, '#ffffff');
  px(ctx, 19, 4, 13, 12, '#ffffff');
  px(ctx, 4, 4, 13, 2, '#1a1a1a');
  px(ctx, 19, 4, 13, 2, '#1a1a1a');
  px(ctx, 4, 14, 13, 2, '#1a1a1a');
  px(ctx, 19, 14, 13, 2, '#1a1a1a');
  px(ctx, 4, 4, 2, 12, '#1a1a1a');
  px(ctx, 15, 4, 2, 12, '#1a1a1a');
  px(ctx, 19, 4, 2, 12, '#1a1a1a');
  px(ctx, 30, 4, 2, 12, '#1a1a1a');
  px(ctx, 11, 7, 4, 6, '#1a1a1a');
  px(ctx, 26, 7, 4, 6, '#1a1a1a');

  // Robot chest.
  px(ctx, 2, 20, 32, 20, '#ff5fa2');
  px(ctx, 8, 24, 20, 12, '#d7dde6');
  px(ctx, 15, 27, 6, 6, '#e23b3b');

  var stepping = player.onGround && Math.abs(player.vx) > 0.4 && Math.floor(SRB.frame / 6) % 2 === 0;
  px(ctx, 2, 40, 14, 8, '#e23d84');
  px(ctx, 20, stepping ? 38 : 40, 14, 8, '#e23d84');

  if (player.hasJetpack) {
    px(ctx, -16, 16, 14, 24, '#9aa3af');
    px(ctx, -16, 12, 14, 6, '#e23b3b');
    px(ctx, -14, 14, 10, 4, '#f4f7fb');
    if (player.flying) {
      var tall = Math.floor(SRB.frame / 4) % 2 === 0;
      px(ctx, -13, 40, 8, tall ? 14 : 8, '#ffd23f');
      px(ctx, -11, 48, 4, tall ? 8 : 4, '#ff9f1c');
    }
  }

  ctx.restore();
}

function drawHud(ctx, player) {
  ctx.textAlign = 'left';
  ctx.font = '700 13px Trebuchet MS, Arial';
  ctx.fillStyle = '#1c2430';
  ctx.fillText('HEALTH', 16, 22);
  drawBar(ctx, 84, 10, 170, 14, player.health / 100, '#2ebd4f');
  ctx.fillStyle = '#1c2430';
  ctx.fillText(String(Math.max(0, player.health)), 262, 22);

  if (player.hasJetpack) {
    ctx.fillText('FUEL', 16, 46);
    drawBar(ctx, 84, 34, 170, 14, player.flyTime / SRB.PLAYER.maxFly, '#ffd23f');
  }
}

function drawBar(ctx, x, y, w, h, ratio, fill) {
  var amount = Math.max(0, Math.min(1, ratio));
  px(ctx, x - 2, y - 2, w + 4, h + 4, '#1c2430');
  px(ctx, x, y, w, h, '#3d4a5c');
  px(ctx, x, y, Math.round(w * amount), h, fill);
}

function drawNote(ctx, text) {
  ctx.font = '700 16px Trebuchet MS, Arial';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1c2430';
  ctx.fillText(text, SRB.VIEW_W / 2 + 1, 79);
  ctx.fillStyle = '#fff8e8';
  ctx.fillText(text, SRB.VIEW_W / 2, 78);
}

function drawWin(ctx) {
  px(ctx, 150, 168, 600, 120, 'rgba(28, 36, 48, 0.82)');
  ctx.textAlign = 'center';
  ctx.font = '700 36px Trebuchet MS, Arial';
  ctx.fillStyle = '#ffe56a';
  ctx.fillText('LEVEL COMPLETE!', SRB.VIEW_W / 2, 228);
  ctx.font = '700 16px Trebuchet MS, Arial';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('Super Rabbit Boy made it.', SRB.VIEW_W / 2, 258);
}
