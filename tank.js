const r = require("raylib");

const createTank = function (x, y, width, height, colour) {
    return {
        rect: {
            x,
            y,
            width,
            height,
        },
        colour,
    };
};

const drawTank = function (tank) {
    const { rect, colour } = tank;

    r.DrawRectangleRec(rect, colour);
};

module.exports = {
    createTank,
    drawTank,
};
