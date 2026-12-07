import type { PlatformSolution } from '@/lib/platform/solutions'

/**
 * A solution's own logo, small, beside its name (3eesh.life has one; the
 * property management solution uses the Accez brand and shows none here).
 * Decorative: the name next to it already says what it is.
 */
export default function SolutionLogo({ solution, height = 18 }: { solution: Pick<PlatformSolution, 'logo'>; height?: number }) {
  if (!solution.logo) return null
  const width = Math.round((height * 862) / 487)
  return <img src={solution.logo} alt="" width={width} height={height} className="shrink-0 rounded-[4px]" style={{ height, width }} />
}
