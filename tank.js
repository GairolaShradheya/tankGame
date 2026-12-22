const r = require("raylib");
const {
  checkCollisionWithBullet,
  checkCollisionRecs,
  getCorners,
  areCornersColliding,
  areOverlapping,
} = require("./geometry");

const createTank = function (name, x, y, width, height, speed, colour) {
  return {
    name,
    rect: {
      x,
      y,
      width,
      height,
    },
    origin: {
      x: width / 2,
      y: height / 2,
    },
    rotation: 180,
    bullets: [],
    health: 10,
    speed,
    colour,
  };
};

const createBullet = function (rect, rotation, speed) {
  const { x, y, width } = rect;
  return {
    center: {
      x,
      y,
    },
    radius: width / 18,
    rotation: rotation,
    speed,
  };
};

const createObstacle = function (x, y, width, height) {
  return {
    rect: {
      x,
      y,
      width,
      height,
    },
    origin: {
      x: width / 2,
      y: height / 2,
    },
    rotation: 180,
    colour: r.GRAY,
  };
};

const drawTank = function (tank, texture) {
  const { rect, origin, rotation } = tank;
  r.DrawTexturePro(
    texture,
    {
      x: 500,
      y: 0,
      width: 500,
      height: 1000,
    },
    rect,
    origin,
    rotation + 180,
    r.WHITE,
  );
};

const drawObstacle = function (obstacle, texture) {
  const { rect, origin, rotation, colour } = obstacle;
  r.DrawRectanglePro(rect, origin, rotation, colour);
  r.DrawTexturePro(
    texture,
    {
      x: 100,
      y: 0,
      width: 700,
      height: 700,
    },
    rect,
    origin,
    rotation + 180,
    r.WHITE,
  );
};

const drawObstacles = function (obstacles, texture) {
  for (const obstacle of obstacles) {
    drawObstacle(obstacle, texture);
  }
};

const drawTanks = function (tanks) {
  tanks.forEach((tank) => drawTank(tank));
};

const rotateLeft = function (tank) {
  if (tank.rotation <= 0) tank.rotation = 360;
  tank.rotation += -2;
};
const rotateRight = function (tank) {
  if (tank.rotation >= 360) tank.rotation = 0;
  tank.rotation += 2;
};

const direction = {
  forward: 1,
  backward: -1,
  static: 0,
};
const unshiftRec = function (rect, origin) {
  return {
    x: rect.x - origin.x,
    y: rect.y - origin.y,
    width: rect.width,
    height: rect.height,
  };
};

const updateCoordinates = function (position, speed, angle, direction) {
  position.x +=
    -speed * Math.sin((angle * Math.PI) / 180) * Math.SQRT2 * direction;
  position.y +=
    speed * Math.cos((angle * Math.PI) / 180) * Math.SQRT2 * direction;
};

const goAhead = function (tank, obstacles) {
  const rect = unshiftRec(tank.rect, tank.origin);
  rect.height = tank.rect.height / 2;
  let isOnBoundry =
    (rect.x + rect.width >= 1200 && tank.rotation >= 180) ||
    (rect.x <= 0 && tank.rotation <= 180) ||
    (rect.y <= 0 && tank.rotation >= 90 && tank.rotation <= 270) ||
    (rect.y + rect.height >= 800 &&
      (tank.rotation >= 270 || tank.rotation <= 90));

  for (const obstacle of obstacles) {
    if (
      areOverlapping(
        { ...tank, rect: { ...rect, height: rect.height / 2 } },
        {
          ...obstacle,
          rect: unshiftRec(obstacle.rect, obstacle.origin),
        },
      )
    )
      return;
  }
  if (isOnBoundry) return;
  updateCoordinates(tank.rect, tank.speed, tank.rotation, direction.forward);
};

const goBackward = function (tank) {
  const rect = unshiftRec(tank.rect, tank.origin);
  const isOnBoundry =
    (rect.x + rect.width >= 1200 && tank.rotation <= 180) ||
    (rect.x <= 0 && tank.rotation >= 180) ||
    (rect.y + rect.height >= 800 &&
      tank.rotation >= 90 &&
      tank.rotation <= 270) ||
    (rect.y <= 0 && (tank.rotation >= 270 || tank.rotation <= 90));

  if (isOnBoundry) return;
  updateCoordinates(tank.rect, tank.speed, tank.rotation, direction.backward);
};

const updateBullet = function (tank, tank2, obstacles) {
  tank.fire = true;

  for (const bullet of tank.bullets) {
    if (
      Math.abs(bullet.center.x) >= 1200 ||
      Math.abs(bullet.center.y) >= 1200
    ) {
      tank.bullets.shift();
      continue;
    }
    if (
      checkCollisionWithBullet(bullet, unshiftRec(tank2.rect, tank2.origin))
    ) {
      tank2.health--;
      tank.bullets.shift();
      continue;
    }
    for (const obstacle of obstacles) {
      if (checkCollisionWithBullet(bullet, obstacle.rect)) {
        tank.bullets.shift();
        continue;
      }
    }
    updateCoordinates(
      bullet.center,
      bullet.speed,
      bullet.rotation,
      direction.forward,
    );
  }
};

module.exports = {
  createTank,
  createBullet,
  createObstacle,
  drawTank,
  drawTanks,
  drawObstacles,
  rotateLeft,
  rotateRight,
  goAhead,
  goBackward,
  updateBullet,
  unshiftRec,
};
