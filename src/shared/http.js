function asyncHandler(handler) {
    return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function notFound(entity) {
    const error = new Error(`${entity} no encontrado`);
    error.statusCode = 404;
    return error;
}

module.exports = { asyncHandler, notFound };
