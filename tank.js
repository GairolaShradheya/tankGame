const r = require("raylib");
const { checkCollisionWithBullet } = require("./geometry");

const createTank = function (name, x, y, width, height, speed, colour) {
    return {
        name,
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

const drawTanks = function (tanks) {
    for (const tank of tanks) {
        drawTank(tank);
    }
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
const getTankDirection = function (angle) {
    return angle >= 0 && angle <= 180 ? -1 : 1;
};

const updateCoordinates = function (position, speed, angle, direction) {
    position.x +=
        -speed * Math.sin((angle * Math.PI) / 180) * Math.SQRT2 * direction;
    position.y +=
        speed * Math.cos((angle * Math.PI) / 180) * Math.SQRT2 * direction;
};

const goAhead = function (tank) {
    const isOnBoundry =
        (tank.rect.x >= 1200 && tank.rotation >= 180) ||
        (tank.rect.x <= 0 && tank.rotation <= 180) ||
        (tank.rect.y <= 0 && tank.rotation >= 90 && tank.rotation <= 270) ||
        (tank.rect.y >= 800 && (tank.rotation >= 270 || tank.rotation <= 90));

    const dir = isOnBoundry ? direction.static : direction.forward;
    updateCoordinates(tank.rect, tank.speed, tank.rotation, dir);
    updateCoordinates(tank.gun.rect, tank.speed, tank.rotation, dir);
};

const goBackward = function (tank) {
    const isOnBoundry =
        (tank.rect.x >= 1200 && tank.rotation <= 180) ||
        (tank.rect.x <= 0 && tank.rotation >= 180) ||
        (tank.rect.y >= 800 && tank.rotation >= 90 && tank.rotation <= 270) ||
        (tank.rect.y <= 0 && (tank.rotation >= 270 || tank.rotation <= 90));

    const dir = isOnBoundry ? direction.static : direction.backward;
    updateCoordinates(tank.rect, tank.speed, tank.rotation, dir);
    updateCoordinates(tank.gun.rect, tank.speed, tank.rotation, dir);
};

const unshiftRec = function (rect, origin) {
    return {
        x: rect.x - origin.x,
        y: rect.y - origin.y,
        width: rect.width,
        height: rect.height,
    };
};

const updateBullet = function (tank, tank2) {
    tank.fire = true;

    for (const bullet of tank.bullets) {
        updateCoordinates(
            bullet.center,
            bullet.speed,
            bullet.rotation,
            direction.forward,
        );
        if (
            Math.abs(bullet.center.x) >= 1200 ||
            Math.abs(bullet.center.y) >= 1200
        ) {
            tank.bullets.shift();
        }

        if (
            checkCollisionWithBullet(
                bullet,
                unshiftRec(tank2.rect, tank2.origin),
            )
        ) {
            return { status: true, cause: `${tank.name} won` };
        }
    }
    return { status: false };
};

module.exports = {
    createTank,
    createBullet,
    drawTank,
    drawTanks,
    rotateLeft,
    rotateRight,
    goAhead,
    goBackward,
    updateBullet,
};
