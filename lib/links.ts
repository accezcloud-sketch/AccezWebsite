/**
 * External Accez platform URLs.
 *
 * Centralised so the marketing site can be pointed at staging without hunting
 * through components. Staging equivalent:
 *   PORTAL_SIGN_UP -> https://stage.accez.cloud/sign-up
 *
 * NOTE: the customer-facing booking site (3eesh.life/business) is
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
 * 3eesh.life, the second solution, has its own partner portal. Buttons that
 * promise a new account ("Get started", "Start free", "Create an account")
 * open its sign-up page. Changed 19 Dec 2026 after the team found sign-up
 * buttons landing on the login screen. Since 20 Dec 2026 the header menu is
 * "Sign up" too (owner), so the login URLs below are kept for reference only.
 */
export const PROVIDER_SIGN_UP = 'https://partners.3eesh.life/sp/signup'

/** Property manager portal (existing product). */
export const PORTAL = 'https://portal.accez.cloud'

/** Property manager portal sign-in (existing customers). */
export const PORTAL_LOGIN = 'https://portal.accez.cloud/login'

/** 3eesh.life partner sign-in, for businesses that already have an account. */
export const PROVIDER_LOGIN = 'https://partners.3eesh.life/sp/login'

/**
 * The WhatsApp chat link shown in the contact section and the footer: the
 * Saudi company number +966 55 132 7626 (team call 18 Dec 2026, replaces the
 * old +1 844 number). Change it here only.
 */
export const WHATSAPP = 'https://wa.me/966551327626'
