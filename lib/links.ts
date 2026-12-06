/**
 * External Accez platform URLs.
 *
 * Centralised so the marketing site can be pointed at staging without hunting
 * through components. Staging equivalent:
 *   PORTAL_SIGN_UP -> https://stage.accez.cloud/sign-up
 *
 * NOTE: the customer-facing booking site (sp.accez.cloud/business) is
 * deliberately NOT linked from this website — it is for customers booking
 * services, not for people signing up. Every CTA here goes to the sign-up
 * page instead.
 */

/**
 * Sign-up entry point for the platform. The page shows two account cards —
 * "Property Manager" and a second one for the business portal, which is now
 * 3eesh.life (see PROVIDER_SIGN_UP).
 */
export const PORTAL_SIGN_UP = 'https://portal.accez.cloud/sign-up'

/**
 * 3eesh.life (formerly the Accez service provider solution) has its own
 * partner portal. The owner asked for every 3eesh.life button on this site
 * (page CTAs, pricing, blog boxes, sign in) to open the portal's login page,
 * which is also where new businesses start.
 */
export const PROVIDER_SIGN_UP = 'https://partners.3eesh.life/sp/login'

/** Property manager portal (existing product). */
export const PORTAL = 'https://portal.accez.cloud'

/** Property manager portal sign-in (existing customers). */
export const PORTAL_LOGIN = 'https://portal.accez.cloud/login'

/** 3eesh.life partner sign-in. The same page as PROVIDER_SIGN_UP. */
export const PROVIDER_LOGIN = 'https://partners.3eesh.life/sp/login'
