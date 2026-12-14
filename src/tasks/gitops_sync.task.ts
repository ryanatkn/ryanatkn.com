import { env } from '@fuzdev/gro/env.ts';
import { fs } from '@fuzdev/gro/fs.ts';
import { create_fs_paths } from '@fuzdev/gro/fs_paths.ts';
import { GIT_LOCAL_PASS_ENV, to_git_program } from '@fuzdev/gro/git.ts';
import { spawn } from '@fuzdev/gro/spawn.ts';

import { create_gitops_sync_task } from '@fuzdev/fuz_repos/gitops_sync_task.ts';
import config from '../../gitops.config.ts';

/** @nodocs */
export const task = create_gitops_sync_task(() => ({
	config,
	fs_paths: create_fs_paths(fs),
	// it fetches, so git needs the user's ssh agent and credential helpers
	repos: spawn.find('repos', { pass_env: 'all' }),
	git: to_git_program(spawn, { pass_env: GIT_LOCAL_PASS_ENV }),
	env: env.narrow(['SECRET_GITHUB_API_TOKEN'])
}));
