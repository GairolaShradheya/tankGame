const getRandom = function (start, end) {
    return Math.trunc(start + Math.random() * (end - start));
};

const isInRange = function (point, rangeStart, rangeEnd) {
    return point >= rangeStart && point <= rangeEnd;
};

const areRangeOverlapping = function (
    range1Start,
    range1End,
    range2Start,
    range2End,
) {
    return (
        isInRange(range1Start, range2Start, range2End) ||
        isInRange(range1End, range2Start, range2End)
    );
};

const checkCollisionRecs = function (rec1, rec2) {
    const rec1Start = rec1.x;
    const rec1End = rec1Start + rec1.width;
    const rec1Top = rec1.y;
    const rec1Bottom = rec1Top + rec1.height;

    const rec2Start = rec2.x;
    const rec2End = rec2Start + rec2.width;
    const rec2Top = rec2.y;
    const rec2Bottom = rec2Top + rec2.height;
    return (
        areRangeOverlapping(rec1Start, rec1End, rec2Start, rec2End) &&
        areRangeOverlapping(rec1Top, rec1Bottom, rec2Top, rec2Bottom)
    );
};

const checkCollisionWithBullet = function (circle, rec) {
    const { center, radius } = circle;

    const recStart = rec.x;
    const recEnd = recStart + rec.width;
    const recTop = rec.y;
    const recBottom = recTop + rec.height;

    const circleStart = center.x - circle.radius;
    const circleEnd = center.x + circle.radius;
    const circleTop = center.y - circle.radius;
    const circleBottom = center.y + circle.radius;
    return (
        areRangeOverlapping(circleStart, circleEnd, recStart, recEnd) &&
        areRangeOverlapping(circleTop, circleBottom, recTop, recBottom)
    );
};

module.exports = {
    getRandom,
    checkCollisionRecs,
    checkCollisionWithBullet,
};
