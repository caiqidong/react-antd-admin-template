import { bgRed, green, red } from 'kolorist';

export const locale = {
  gitCommitVerify: `${bgRed(' 错误 ')} ${red('git 提交信息必须符合 Conventional Commits 标准!')}\n\n${green(
    '提交格式示例: feat(scope): description\n获取 Conventional Commits 规范: https://conventionalcommits.org'
  )}`
};
