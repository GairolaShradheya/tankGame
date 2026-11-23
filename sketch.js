const r = require("raylib");

const setup = function () {
    r.InitWindow(800, 800, "Game");
    r.SetTargetFPS(60);
};

const update = function (world) {};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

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
