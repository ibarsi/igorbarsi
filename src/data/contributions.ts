export const contributions = [
  {
    name: 'CodeBurn',
    description:
      'I cut the time for an Antigravity usage report from 53 seconds to about 2 seconds in a local benchmark. The output stayed identical.',
    category: 'Developer tools',
    language: 'TypeScript',
    mergedLabel: 'Dec 2026',
    url: 'https://github.com/getagentseal/codeburn/pull/1970',
  },
  {
    name: 'TypeWhisper',
    description:
      'I fixed a macOS hotkey resource leak. A repeated setup test showed five registered keyboard listeners before the fix and one after it.',
    category: 'macOS dictation',
    language: 'Swift',
    mergedLabel: 'Jun 2026',
    url: 'https://github.com/TypeWhisper/typewhisper-mac/pull/779',
  },
  {
    name: 'Homebrew Cask',
    description:
      'I restored a broken macOS upgrade. I verified and updated the checksums for the Intel and Apple silicon downloads.',
    category: 'macOS tooling',
    language: 'Ruby',
    mergedLabel: 'Jun 2026',
    url: 'https://github.com/Homebrew/homebrew-cask/pull/271014',
  },
];
