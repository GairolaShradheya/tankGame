const sketch = require("./sketch");

const loop = function (world) {
    world.cf = 0;
    while (sketch.running()) {
        sketch.update(world);
        sketch.draw(world);
        world.cf++;
    }
};

const main = function () {
    loop(sketch.setup());
    sketch.teardown();
};

main();
