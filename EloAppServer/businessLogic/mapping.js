export const mapSnakeToCamel = (snake) => {
    if (!snake) return {};

    if (Array.isArray(snake)) {
        return snake.map((snakeObj) => mapObjectSnakeToCamel(snakeObj));
    } else {
        return mapObjectSnakeToCamel(snake);
    }
};

const mapObjectSnakeToCamel = (snakeObj) => {
    const camelObj = {};
    Object.keys(snakeObj).forEach((key) => {
        const newKey = key.replace(/\B_([a-z])/g, (_, letter) =>
            letter.toUpperCase(),
        );
        camelObj[newKey] = snakeObj[key];
    });
    return camelObj;
};
