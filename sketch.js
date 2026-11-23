const r = require("raylib");
const {
    createTank,
    createBullet,
    drawTank,
    rotateLeft,
    rotateRight,
    goAhead,
    goBackward,
    fire,
} = require("./tank");

const setup = function () {
    r.InitWindow(800, 800, "Game");
    r.SetTargetFPS(60);

    const mainTank = createTank(200, 150, 70, 60, 3, r.GREEN);

    return { mainTank };
};

const update = function (world) {
    if (r.IsKeyDown(r.KEY_LEFT)) rotateLeft(world.mainTank);
    if (r.IsKeyDown(r.KEY_RIGHT)) rotateRight(world.mainTank);
    if (r.IsKeyDown(r.KEY_UP)) goAhead(world.mainTank);
    if (r.IsKeyDown(r.KEY_DOWN)) goBackward(world.mainTank);
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.mainTank.bullets.push(
            createBullet(world.mainTank.gun.rect, world.mainTank.rotation, 10),
        );
    }
    fire(world.mainTank);
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    for (const bullet of world.mainTank.bullets) {
        r.DrawCircleV(bullet.center, bullet.radius, r.RED);
    }

    drawTank(world.mainTank);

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
