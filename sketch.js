const r = require("raylib");
const { createTank, drawTank } = require("./tank");

const setup = function () {
    r.InitWindow(800, 800, "Game");
    r.SetTargetFPS(60);

    const mainTank = createTank(200, 150, 70, 80, r.GREEN);

    return { mainTank };
};

const update = function (world) {};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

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
