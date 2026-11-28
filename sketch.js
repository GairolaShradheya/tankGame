const r = require("raylib");
const {
    getRandom,
    checkCollisionRecs,
    checkCollisionWithBullet,
} = require("./geometry");

const {
    createTank,
    createBullet,
    drawTank,
    drawTanks,
    rotateLeft,
    rotateRight,
    goAhead,
    goBackward,
    updateBullet,
} = require("./tank");

const generateRandomTanks = function (arr, numberOfTanks) {
    for (let i = 0; i < numberOfTanks; i++) {
        const randomX = getRandom(0, 800);
        const randomY = getRandom(0, 800);
        arr.push(createTank(randomX, randomY, 60, 50, 3, r.RED));
    }
};

const setup = function () {
    r.InitWindow(1200, 800, "Game");
    r.SetTargetFPS(60);

    // const numberOfEnemyTanks = 5;
    // const enemyTanks = [];
    // generateRandomTanks(enemyTanks, numberOfEnemyTanks);

    const mainTank = createTank(
        "Green",
        getRandom(600, 1130),
        getRandom(30, 740),
        70,
        60,
        3,
        r.GREEN,
    );
    const enemyTank = createTank(
        "Red",
        getRandom(0, 530),
        getRandom(30, 740),
        70,
        60,
        3,
        r.RED,
    );

    const game = {
        isOver: false,
        cause: "",
    };

    return { game, tanks: { mainTank, enemyTank } };
};

function checkKeyPressed(enemyTank, mainTank, game) {
    if (r.IsKeyDown(r.KEY_A)) rotateLeft(enemyTank);
    if (r.IsKeyDown(r.KEY_D)) rotateRight(enemyTank);
    if (r.IsKeyDown(r.KEY_W)) goAhead(enemyTank);
    if (r.IsKeyDown(r.KEY_S)) goBackward(enemyTank);
    if (r.IsKeyPressed(r.KEY_F)) {
        enemyTank.bullets.push(
            createBullet(enemyTank.gun.rect, enemyTank.rotation, 10),
        );
    }
    if (r.IsKeyDown(r.KEY_LEFT)) rotateLeft(mainTank);
    if (r.IsKeyDown(r.KEY_RIGHT)) rotateRight(mainTank);
    if (r.IsKeyDown(r.KEY_UP)) goAhead(mainTank);
    if (r.IsKeyDown(r.KEY_DOWN)) goBackward(mainTank);
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        mainTank.bullets.push(
            createBullet(mainTank.gun.rect, mainTank.rotation, 10),
        );
    }
    if (r.IsKeyDown(r.KEY_R)) game.isOver = false;
}

const controlTank = function (tank1, tank2, game) {
    const isCollided = updateBullet(tank1, tank2);
    if (isCollided.status) {
        game.cause = isCollided.cause;
        game.isOver = true;
    }
};

const update = function (world) {
    if (world.game.isOver) return;
    const { mainTank, enemyTank } = world.tanks;

    checkKeyPressed(enemyTank, mainTank, world.game);

    controlTank(mainTank, enemyTank, world.game);
    controlTank(enemyTank, mainTank, world.game);
    if (checkCollisionRecs(mainTank.rect, enemyTank.rect)) {
        world.game.isOver = true;
        world.game.cause = "Tanks crashed.";
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    drawTank(world.tanks.mainTank);
    drawTank(world.tanks.enemyTank);

    if (world.game.isOver) {
        r.DrawText(`GAME OVER\n${world.game.cause}`, 100, 300, 50, r.RED);
    }
    for (const bullet of world.tanks.mainTank.bullets) {
        r.DrawCircleV(bullet.center, bullet.radius, r.GREEN);
    }
    for (const bullet of world.tanks.enemyTank.bullets) {
        r.DrawCircleV(bullet.center, bullet.radius, r.RED);
    }

    // drawTanks(world.tanks.enemyTanks);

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
