/**
 * auth.controller.js
 * ------------------------------------------------------------------
 * Deliberately "dumb": every handler does the same three things and
 * nothing more -
 *   1. extract input from `req`
 *   2. call the service
 *   3. shape the HTTP response (status code, cookie, ApiResponse)
 * All decisions ("is this password correct", "should this token be
 * rotated") live in auth.service.js. This split is what lets
 * auth.service.js be unit-tested with zero Express involved.
 * ------------------------------------------------------------------
 */
const authService = require('../services/auth.service');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { setRefreshTokenCookie, clearRefreshTokenCookie } = require('../utils/cookie.util');
const { REFRESH_TOKEN_COOKIE } = require('../constants/cookies');
const HTTP_STATUS = require('../constants/httpStatus');

const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken, refreshTokenExpiresAt } = await authService.register(
    req.body,
    { ip: req.ip }
  );

  setRefreshTokenCookie(res, refreshToken, refreshTokenExpiresAt);

  new ApiResponse(
    HTTP_STATUS.CREATED,
    { user, accessToken },
    'Account created successfully.'
  ).send(res);
});

const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken, refreshTokenExpiresAt } = await authService.login(
    req.body,
    { ip: req.ip }
  );

  setRefreshTokenCookie(res, refreshToken, refreshTokenExpiresAt);

  new ApiResponse(HTTP_STATUS.OK, { user, accessToken }, 'Logged in successfully.').send(res);
});

const refresh = asyncHandler(async (req, res) => {
  const rawRefreshToken = req.cookies?.[REFRESH_TOKEN_COOKIE];

  if (!rawRefreshToken) {
    throw ApiError.unauthorized('No refresh token provided.');
  }

  const { user, accessToken, refreshToken, refreshTokenExpiresAt } = await authService.refresh(
    rawRefreshToken,
    { ip: req.ip }
  );

  setRefreshTokenCookie(res, refreshToken, refreshTokenExpiresAt);

  new ApiResponse(HTTP_STATUS.OK, { user, accessToken }, 'Token refreshed successfully.').send(res);
});

const logout = asyncHandler(async (req, res) => {
  const rawRefreshToken = req.cookies?.[REFRESH_TOKEN_COOKIE];

  await authService.logout(rawRefreshToken);
  clearRefreshTokenCookie(res);

  new ApiResponse(HTTP_STATUS.OK, null, 'Logged out successfully.').send(res);
});

const me = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);
  new ApiResponse(HTTP_STATUS.OK, user, 'Success').send(res);
});

module.exports = { register, login, refresh, logout, me };
