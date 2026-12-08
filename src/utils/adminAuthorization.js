/** @typedef {Record<string, unknown> | null | undefined} AdminClaims */

/** UI gate only; Firestore Rules must enforce this trusted custom claim too.
 * @param {AdminClaims} claims
 */
export const hasAdminRole = (claims) => claims?.admin === true;
