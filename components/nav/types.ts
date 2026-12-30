/** One link in a navigation menu. */
export interface NavLink {
  label: string
  description?: string
  /** Already-localised href, or an absolute URL. */
  href: string
  external?: boolean
  /** "sign-in": a portal login, which analytics must not count as a sign-up. */
  intent?: 'sign-in'
  /** A small logo shown before the label (a solution's own brand). */
  logo?: string
  /** The logo's width divided by its height. */
  logoAspect?: number
  /** The page being viewed: highlighted, and announced as the current page. */
  current?: boolean
}

/** A group of links, with an optional heading. Groups stack in one column. */
export interface NavSection {
  heading?: string
  links: NavLink[]
}
