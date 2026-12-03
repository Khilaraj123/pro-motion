import type { QualityLevel } from './productionProfiles';

export type CritiqueDimension =
  | 'visual-design'
  | 'animation'
  | 'cinematography'
  | 'sound'
  | 'storytelling';

export type CritiqueSeverity = 'critical' | 'major' | 'minor';

export interface CritiqueIssue {
  dimension: CritiqueDimension;
  issue: string;
  severity: CritiqueSeverity;
  explanation: string;
  suggestedCorrection: string;
  automatable: boolean;
  frameRange?: [number, number];
}

export interface CritiqueReport {
  compositionId: string;
  qualityProfile: QualityLevel;
  inspectedFrames: boolean;
  inspectedPlayback: boolean;
  issues: CritiqueIssue[];
  passed: boolean;
  summary: string;
}

export function buildCritiqueReport(params: {
  compositionId: string;
  qualityProfile: QualityLevel;
  inspectedFrames: boolean;
  inspectedPlayback: boolean;
  issues: CritiqueIssue[];
}): CritiqueReport {
  const hasBlocking = params.issues.some((i) => i.severity === 'critical');
  const passed = params.inspectedFrames && params.inspectedPlayback && !hasBlocking;

  const counts = {
    critical: params.issues.filter((i) => i.severity === 'critical').length,
    major: params.issues.filter((i) => i.severity === 'major').length,
    minor: params.issues.filter((i) => i.severity === 'minor').length,
  };

  const summary = !params.inspectedFrames || !params.inspectedPlayback
    ? 'Incomplete QA: rendered frames and playback must both be inspected.'
    : passed
      ? `Passed (${counts.major} major, ${counts.minor} minor issues).`
      : `Failed with ${counts.critical} critical, ${counts.major} major, ${counts.minor} minor issues.`;

  return {
    ...params,
    passed,
    summary,
  };
}

export function formatCritiqueMarkdown(report: CritiqueReport): string {
  const lines: string[] = [
    `# Creative Critique Report: ${report.compositionId}`,
    `- **Quality Profile**: \`${report.qualityProfile}\``,
    `- **Rendered Frames Inspected**: ${report.inspectedFrames ? 'Yes' : 'No'}`,
    `- **Playback Inspected**: ${report.inspectedPlayback ? 'Yes' : 'No'}`,
    `- **Status**: ${report.passed ? 'PASSED' : 'NEEDS REVISION'} — ${report.summary}`,
    '',
  ];

  if (report.issues.length === 0) {
    lines.push('No creative or technical issues logged.');
    return lines.join('\n');
  }

  lines.push('| Dimension | Severity | Issue | Frames | Automatable | Suggested Correction |');
  lines.push('| :--- | :--- | :--- | :--- | :--- | :--- |');
  for (const item of report.issues) {
    const frames = item.frameRange ? `${item.frameRange[0]}-${item.frameRange[1]}` : 'All';
    lines.push(
      `| ${item.dimension} | **${item.severity}** | ${item.issue} | ${frames} | ${item.automatable ? 'Yes' : 'No'} | ${item.suggestedCorrection} |`
    );
  }

  return lines.join('\n');
}
