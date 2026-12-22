const r = require("raylib");
const {
  getRandom,
  checkCollisionRecs,
  areOverlapping,
  checkCollisionWithBullet,
} = require("./geometry");

const {
  createTank,
  createBullet,
  createObstacle,
  drawTank,
  drawObstacles,
  rotateLeft,
  rotateRight,
  goAhead,
  goBackward,
  updateBullet,
  unshiftRec,
} = require("./tank");

const generateRandomObstacle = function (obstacles, numberOfObst) {
  if (numberOfObst === obstacles.length) return obstacles;

  const randomX = getRandom(100, 1100);
  const randomY = getRandom(100, 700);

  if (!obstacles.some((ob) => ob.x === randomX && ob.y === randomY)) {
    obstacles.push(createObstacle(randomX, randomY, 80, 80, r.RED));
  }

  return generateRandomObstacle(obstacles, numberOfObst);
};

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(1200, 800, "Game");
  r.SetTargetFPS(60);

  const mainTank = createTank(
    "Green",
    getRandom(600, 1130),
    getRandom(30, 740),
    70,
    120,
    3,
    r.GREEN,
  );
  const enemyTank = createTank(
    "Red",
    getRandom(0, 530),
    getRandom(30, 740),
    70,
    120,
    3,
    r.RED,
  );

  const game = {
    isOver: false,
    cause: "",
    collidingAngle: 0,
  };

  const textures = {
    tank: r.LoadTexture("./assets/tank.png"),
    obstacle: r.LoadTexture("./assets/rock.png"),
    rock: r.LoadTexture("./assets/rocky.png"),
  };

  const obstacles = generateRandomObstacle([], 5);

  return { game, tanks: { mainTank, enemyTank }, obstacles, textures };
};

function checkKeyPressed(enemyTank, mainTank, world, obstacles) {
  if (r.IsKeyDown(r.KEY_A)) rotateLeft(enemyTank);
  if (r.IsKeyDown(r.KEY_D)) rotateRight(enemyTank);
  if (r.IsKeyDown(r.KEY_W)) goAhead(enemyTank, obstacles, world.game);
  if (r.IsKeyDown(r.KEY_S)) goBackward(enemyTank);
  if (r.IsKeyPressed(r.KEY_F)) {
    enemyTank.bullets.push(
      createBullet(enemyTank.rect, enemyTank.rotation, 10),
    );
  }

  if (r.IsKeyDown(r.KEY_LEFT)) rotateLeft(mainTank);
  if (r.IsKeyDown(r.KEY_RIGHT)) rotateRight(mainTank);
  if (r.IsKeyDown(r.KEY_UP)) goAhead(mainTank, obstacles, world.game);
  if (r.IsKeyDown(r.KEY_DOWN)) goBackward(mainTank);
  if (r.IsKeyPressed(r.KEY_SPACE) || r.IsKeyDown(r.KEY_M)) {
    mainTank.bullets.push(createBullet(mainTank.rect, mainTank.rotation, 15));
  }
  if (r.IsKeyDown(r.KEY_L)) {
    mainTank.bullets.push(
      createBullet(mainTank.rect, (mainTank.rotation += world.cf), 10),
    );
  }
  if (r.IsKeyDown(r.KEY_R)) world.game.isOver = false;
}

const update = function (world) {
  if (world.game.isOver) return;
  const { mainTank, enemyTank } = world.tanks;

  checkKeyPressed(enemyTank, mainTank, world, world.obstacles);

  updateBullet(mainTank, enemyTank, world.obstacles);
  updateBullet(enemyTank, mainTank, world.obstacles);

  if (mainTank.health <= 0) {
    world.game.cause = `Red Won.`;
    world.game.isOver = true;
    return;
  }
  if (enemyTank.health <= 0) {
    world.game.cause = `Green Won.`;
    world.game.isOver = true;
    return;
  }
  if (checkCollisionRecs(mainTank.rect, enemyTank.rect)) {
    world.game.isOver = true;
    world.game.cause = "Tanks crashed.";
    return;
  }
  // if (
  //     checkCollisionRecs(
  //         unshiftRec(mainTank.rect, mainTank.origin),
  //         unshiftRec(world.obstacles[0].rect, world.obstacles[0].origin),
  //     )
  // ) {
  //     world.game.isOver = true;
  //     world.game.cause = "Tanks crashed.";
  //     return;
  // }
  // if (areOverlapping(mainTank, enemyTank)) {
  //     world.game.isOver = true;
  //     world.game.cause = "Tanks crashed.";
  //     return;
  // }
};

const draw = function (world) {
  const { mainTank, enemyTank } = world.tanks;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  mainTank.bullets.forEach((bullet) =>
    r.DrawCircleV(bullet.center, bullet.radius, r.GREEN),
  );
  enemyTank.bullets.forEach((bullet) =>
    r.DrawCircleV(bullet.center, bullet.radius, r.RED),
  );
  drawObstacles(world.obstacles, world.textures.rock);
  drawTank(mainTank, world.textures.tank);

  drawTank(enemyTank, world.textures.tank);

  if (world.game.isOver) {
    r.DrawText(`GAME OVER\n\t${world.game.cause}`, 100, 300, 50, r.VIOLET);
  }

  r.DrawText(`Health : ${mainTank.health}`, 1045, 0, 30, mainTank.colour);
  r.DrawText(`Health : ${enemyTank.health}`, 0, 0, 30, enemyTank.colour);

  r.EndDrawing();
};

const running = function () {
  return !r.WindowShouldClose();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
