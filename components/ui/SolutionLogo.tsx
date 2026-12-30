import type { PlatformSolution } from '@/lib/platform/solutions'

/**
 * A solution's own logo, small, beside its name (the Accez mark for property
 * management, the 3eesh.life logo for 3eesh.life), drawn at its own shape.
 * Decorative: the name next to it already says what it is.
 */
export default function SolutionLogo({ solution, height = 18 }: { solution: Pick<PlatformSolution, 'logo' | 'logoAspect'>; height?: number }) {
  if (!solution.logo) return null
  const width = Math.round(height * (solution.logoAspect ?? 1))
  return <img src={solution.logo} alt="" width={width} height={height} className="shrink-0 rounded-[4px]" style={{ height, width }} />
}
