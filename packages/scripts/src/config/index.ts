import process from 'node:process';

import { loadConfig } from 'c12';

import type { CliOption } from '../types';

const defaultOptions: CliOption = {
  changelogOptions: {
    github: {
      repo: process.env.VITE_CHANGELOG_REPO || '',
      token: process.env.VITE_CHANGELOG_TOKEN || ''
    },
    output: 'CHANGELOG.md'
  },
  cleanupDirs: [
    '**/dist',
    '**/package-lock.json',
    '**/yarn.lock',
    '**/pnpm-lock.yaml',
    '**/node_modules',
    '!node_modules/**'
  ],
  cwd: process.cwd(),
  ncuCommandArgs: ['--deep', '-u']
};

export async function loadCliOptions(overrides?: Partial<CliOption>, cwd = process.cwd()) {
  const { config } = await loadConfig<Partial<CliOption>>({
    cwd,
    defaults: defaultOptions,
    dotenv: true,
    name: 'higirls',
    overrides,
    packageJson: true
  });

  return config as CliOption;
}
