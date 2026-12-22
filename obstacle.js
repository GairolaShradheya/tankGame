const r = require("raylib");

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

module.exports = {
  createObstacle,
  drawObstacles,
};
