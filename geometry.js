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
    return range1Start <= range2End && range2Start <= range1End;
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

    const circleStart = center.x - radius;
    const circleEnd = center.x + radius;
    const circleTop = center.y - radius;
    const circleBottom = center.y + radius;
    return (
        areRangeOverlapping(circleStart, circleEnd, recStart, recEnd) &&
        areRangeOverlapping(circleTop, circleBottom, recTop, recBottom)
    );
};

const toRadian = (angle) => angle * (Math.PI / 180);
const toDegree = (angle) => angle * (180 / Math.PI);
const changeAngle = (angle) => toRadian(360 - (angle + 90));

const getCorner = (center, radius, angle) => ({
    x: center.x - radius * Math.cos(angle),
    y: center.y - radius * Math.sin(angle),
});

const getCorners = (rect, angle) => {
    const { x, y, width, height } = rect;
    const center = { x: x + width / 2, y: y + height / 2 };
    const mathAngle = changeAngle(angle);
    const radius = Math.sqrt(width ** 2 + height ** 2) / 2;

    const angles = [
        mathAngle - Math.atan(width / height),
        mathAngle + Math.atan(width / height),
        mathAngle + Math.PI / 2 + Math.atan(height / width),
        mathAngle - Math.PI / 2 - Math.atan(height / width),
    ];
    const corners = [];
    for (const angle of angles) {
        corners.push(getCorner(center, radius, angle));
    }
    return corners;
};

const normalize = (axis) => {
    const length = Math.sqrt(axis.x ** 2 + axis.y ** 2);

    return {
        x: axis.x / length,
        y: axis.y / length,
    };
};

const getAxes = (corners) => {
    const edge1 = {
        x: corners[1].x - corners[0].x,
        y: corners[1].y - corners[0].y,
    };

    const edge2 = {
        x: corners[2].x - corners[1].x,
        y: corners[2].y - corners[1].y,
    };

    const axis1 = {
        x: -edge1.y,
        y: edge1.x,
    };

    const axis2 = {
        x: -edge2.y,
        y: edge2.x,
    };

    return [normalize(axis1), normalize(axis2)];
};

function projectCorners(corners, axis) {
    let min = Infinity;
    let max = -Infinity;

    for (const corner of corners) {
        const projection = corner.x * axis.x + corner.y * axis.y;

        min = Math.min(min, projection);
        max = Math.max(max, projection);
    }

    return { min, max };
}

const hasGap = (projection1, projection2) => {
    return !areRangeOverlapping(
        projection1.min,
        projection1.max,
        projection2.min,
        projection2.max,
    );
};

const areOverlapping = (tank1, tank2) => {
    const rect1Corners = getCorners(tank1.rect, tank1.rotation);
    const rect2Corners = getCorners(tank2.rect, tank2.rotation);

    const axeses = [...getAxes(rect1Corners), ...getAxes(rect2Corners)];

    for (const axes of axeses) {
        const rect1Projection = projectCorners(rect1Corners, axes);
        const rect2Projection = projectCorners(rect2Corners, axes);
        if (hasGap(rect1Projection, rect2Projection)) return false;
    }

    return true;
};

const areCornersColliding = (rect, c1, c2) => {
    // for (const corner of corners) {
    if (
        areRangeOverlapping(c1.x, c2.x, rect.x, rect.x + rect.width) &&
        areRangeOverlapping(c1.y, c2.y, rect.y, rect.y + rect.height)
    ) {
        return true;
    }
    // }
    // return false;
};

module.exports = {
    getRandom,
    getCorners,
    getAxes,
    projectCorners,
    areOverlapping,
    checkCollisionRecs,
    checkCollisionWithBullet,
    areCornersColliding,
};
