const r = require("raylib");

const createTank = function (x, y, width, height, speed, colour) {
    return {
        rect: {
            x,
            y,
            width,
            height,
        },
        gun: {
            rect: {
                x,
                y,
                width: width / 4,
                height,
            },
            origin: {
                x: width / 8,
                y: 0,
            },
        },
        origin: {
            x: width / 2,
            y: height / 2,
        },
        rotation: 180,
        bullets: [],
        fire: false,
        speed,
        colour,
    };
};

const drawTank = function (tank) {
    const { rect, origin, gun, rotation, colour } = tank;

    r.DrawRectanglePro(rect, origin, rotation, colour);
    r.DrawRectanglePro(gun.rect, gun.origin, rotation, colour);
};

const rotateLeft = function (tank) {
    tank.rotation += -2;
};

const rotateRight = function (tank) {
    tank.rotation += 2;
};

module.exports = {
    createTank,
    drawTank,
    rotateLeft,
    rotateRight,
};
