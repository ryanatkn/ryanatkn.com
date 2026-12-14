import { fs } from '@fuzdev/gro/fs.ts';
import { create_fs_paths } from '@fuzdev/gro/fs_paths.ts';
import { to_git_program } from '@fuzdev/gro/git.ts';
import { spawn } from '@fuzdev/gro/spawn.ts';

import { create_gitops_release_task } from '@fuzdev/fuz_repos/gitops_release_task.ts';
import config from '../../gitops.config.ts';

/** @nodocs */
export const task = create_gitops_release_task(() => ({
	config,
	fs_paths: create_fs_paths(fs),
	// it fetches, so git needs the user's ssh agent and credential helpers
	repos: spawn.find('repos', { pass_env: 'all' }),
	// commit hooks and signing are the user's setup
	git: to_git_program(spawn, { pass_env: 'all' }),
	// `~/.npmrc` can name any variable
	npm: spawn.program('npm', { pass_env: 'all' })
}));
