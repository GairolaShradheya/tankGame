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

const createBullet = function (gunRect, rotation, speed) {
    const { x, y, width } = gunRect;
    return {
        center: {
            x,
            y,
        },
        radius: width / 4,
        rotation: rotation,
        speed,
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

const direction = {
    forward: 1,
    backward: -1,
};

const updateCoordinates = function (position, speed, angle, direction) {
    position.x +=
        -speed * Math.sin((angle * Math.PI) / 180) * Math.SQRT2 * direction;
    position.y +=
        speed * Math.cos((angle * Math.PI) / 180) * Math.SQRT2 * direction;
};

const goAhead = function (tank) {
    updateCoordinates(tank.rect, tank.speed, tank.rotation, direction.forward);
    updateCoordinates(
        tank.gun.rect,
        tank.speed,
        tank.rotation,
        direction.forward,
    );
};

const goBackward = function (tank) {
    updateCoordinates(tank.rect, tank.speed, tank.rotation, direction.backward);
    updateCoordinates(
        tank.gun.rect,
        tank.speed,
        tank.rotation,
        direction.backward,
    );
};

const fire = function (tank) {
    for (const bullet of tank.bullets) {
        updateCoordinates(
            bullet.center,
            bullet.speed,
            bullet.rotation,
            direction.forward,
        );
        if (
            Math.abs(bullet.center.x) >= 800 ||
            Math.abs(bullet.center.y) >= 800
        )
            tank.bullets.shift();
    }
};

module.exports = {
    createTank,
    createBullet,
    drawTank,
    rotateLeft,
    rotateRight,
    goAhead,
    goBackward,
    fire,
};
