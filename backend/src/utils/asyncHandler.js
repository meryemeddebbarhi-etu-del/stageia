/**
 * asyncHandler.js
 * ------------------------------------------------------------------
 * Wraps an async Express handler (controller) so that any rejected
 * promise (thrown error, failed await) is automatically forwarded to
 * `next(err)` instead of crashing the process or requiring a
 * try/catch block in every single controller.
 *
 * Usage in a controller:
 *   exports.getStage = asyncHandler(async (req, res) => {
 *     const stage = await stageService.getById(req.params.id);
 *     new ApiResponse(200, stage).send(res);
 *   });
 *
 * Note: the app also loads `express-async-errors` at the entry point
 * as a safety net for any handler that forgets to use this wrapper -
 * but explicit `asyncHandler` is the convention used throughout the
 * codebase for readability and consistency.
 * ------------------------------------------------------------------
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
