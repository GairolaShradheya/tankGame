const r = require("raylib");
const { checkCollisionWithBullet, checkCollisionRecs } = require("./geometry");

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
        health: 10,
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

const createObstacle = function (x, y, width, height) {
    return {
        rect: {
            x,
            y,
            width,
            height,
        },
        colour: r.GRAY,
    };
};

const drawTank = function (tank) {
    const { rect, origin, gun, rotation, colour } = tank;

    r.DrawRectanglePro(rect, origin, rotation, colour);
    r.DrawRectanglePro(gun.rect, gun.origin, rotation, colour);
};

const drawObstacle = function (obstacle) {
    r.DrawRectangleRec(obstacle.rect, obstacle.colour);
};

const drawObstacles = function (obstacles) {
    for (const obstacle of obstacles) {
        drawObstacle(obstacle);
    }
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
    let isOnBoundry =
        (rect.x + rect.width >= 1200 && tank.rotation >= 180) ||
        (rect.x <= 0 && tank.rotation <= 180) ||
        (rect.y <= 0 && tank.rotation >= 90 && tank.rotation <= 270) ||
        (rect.y + rect.height >= 800 &&
            (tank.rotation >= 270 || tank.rotation <= 90));

    // for (const obstacle of obstacles) {
    //     if (checkCollisionRecs(rect, obstacle.rect)) return;
    // }
    if (isOnBoundry) return;
    updateCoordinates(tank.rect, tank.speed, tank.rotation, direction.forward);
    updateCoordinates(
        tank.gun.rect,
        tank.speed,
        tank.rotation,
        direction.forward,
    );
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
    updateCoordinates(
        tank.gun.rect,
        tank.speed,
        tank.rotation,
        direction.backward,
    );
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
            checkCollisionWithBullet(
                bullet,
                unshiftRec(tank2.rect, tank2.origin),
            )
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
};
