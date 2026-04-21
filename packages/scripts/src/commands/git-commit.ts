import { readFileSync } from 'node:fs';
import path from 'node:path';

import { locale } from '../locales';
import { execCommand } from '../shared';

/** Git commit message verify */
export async function gitCommitVerify(ignores: RegExp[] = []) {
  const gitPath = await execCommand('git', ['rev-parse', '--show-toplevel']);

  const gitMsgPath = path.join(gitPath, '.git', 'COMMIT_EDITMSG');

  const commitMsg = readFileSync(gitMsgPath, 'utf8').trim();

  if (ignores.some(regExp => regExp.test(commitMsg))) return;

  const REG_EXP = /(?<type>[a-z]+)(?:\((?<scope>.+)\))?(?<breaking>!)?: (?<description>.+)/i;

  if (!REG_EXP.test(commitMsg)) {
    const errorMsg = locale.gitCommitVerify;

    throw new Error(errorMsg);
  }
}
