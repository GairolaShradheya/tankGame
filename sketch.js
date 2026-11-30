const r = require("raylib");
const {
    getRandom,
    checkCollisionRecs,
    checkCollisionWithBullet,
} = require("./geometry");

const {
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
} = require("./tank");

const generateRandomObstacle = function (numberOfTanks) {
    const obstacles = [];
    for (let i = 0; i < numberOfTanks; i++) {
        const randomX = getRandom(100, 1100);
        const randomY = getRandom(100, 700);
        obstacles.push(createObstacle(randomX, randomY, 20, 30, r.RED));
    }
    return obstacles;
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

    const obstacles = generateRandomObstacle(5);

    return { game, tanks: { mainTank, enemyTank }, obstacles };
};

function checkKeyPressed(enemyTank, mainTank, game, obstacles) {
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
    if (r.IsKeyDown(r.KEY_UP)) goAhead(mainTank, obstacles);
    if (r.IsKeyDown(r.KEY_DOWN)) goBackward(mainTank);
    if (r.IsKeyPressed(r.KEY_SPACE) || r.IsKeyDown(r.KEY_M)) {
        mainTank.bullets.push(
            createBullet(mainTank.gun.rect, mainTank.rotation, 10),
        );
    }
    if (r.IsKeyDown(r.KEY_R)) game.isOver = false;
}

const update = function (world) {
    if (world.game.isOver) return;
    const { mainTank, enemyTank } = world.tanks;

    checkKeyPressed(enemyTank, mainTank, world.game, world.obstacles);

    updateBullet(mainTank, enemyTank, world.obstacles);
    updateBullet(enemyTank, mainTank, world.obstacles);

    if (mainTank.health <= 0) {
        world.game.cause = `Red Won.`;
        world.game.isOver = true;
        return;
    }
    if (enemyTank.health <= 0) {
        world.game.cause = `Green Won.`;
        world.game.isOver = true;
        return;
    }
    if (checkCollisionRecs(mainTank.rect, enemyTank.rect)) {
        world.game.isOver = true;
        world.game.cause = "Tanks crashed.";
        return;
    }
};

const draw = function (world) {
    const { mainTank, enemyTank } = world.tanks;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    drawTank(mainTank);
    drawTank(enemyTank);
    drawObstacles(world.obstacles);

    if (world.game.isOver) {
        r.DrawText(`GAME OVER\n\t${world.game.cause}`, 100, 300, 50, r.VIOLET);
    }

    for (const bullet of mainTank.bullets) {
        r.DrawCircleV(bullet.center, bullet.radius, r.GREEN);
    }
    for (const bullet of enemyTank.bullets) {
        r.DrawCircleV(bullet.center, bullet.radius, r.RED);
    }

    r.DrawText(`Health : ${mainTank.health}`, 1045, 0, 30, mainTank.colour);
    r.DrawText(`Health : ${enemyTank.health}`, 0, 0, 30, enemyTank.colour);

    // drawTanks(enemyTanks);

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
