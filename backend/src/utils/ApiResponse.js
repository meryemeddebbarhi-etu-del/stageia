/**
 * ApiResponse.js
 * ------------------------------------------------------------------
 * Wraps every successful response in the same envelope:
 *   { success: true, message, data, meta }
 *
 * Why this file exists:
 *  - The React frontend's Axios services (src/services/*.js) can rely
 *    on ONE predictable response shape for every endpoint instead of
 *    guessing per-route. Combined with the error handler (which wraps
 *    failures as { success: false, message, errors }), the whole API
 *    surface becomes uniform and easy to consume.
 *  - `meta` carries pagination info (page, limit, total) for list
 *    endpoints (e.g. GET /stagiaires) without polluting `data`.
 * ------------------------------------------------------------------
 */
class ApiResponse {
  constructor(statusCode, data = null, message = 'Success', meta = null) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    if (meta) this.meta = meta;
  }

  send(res) {
    const { statusCode, ...body } = this;
    return res.status(statusCode).json(body);
  }
}

module.exports = ApiResponse;
