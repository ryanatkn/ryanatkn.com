import { fs } from '@fuzdev/gro/fs.ts';
import { create_fs_paths } from '@fuzdev/gro/fs_paths.ts';
import { spawn } from '@fuzdev/gro/spawn.ts';

import { create_gitops_validate_task } from '@fuzdev/fuz_repos/gitops_validate_task.ts';
import { REPOS_PROGRAM_OPTIONS } from '@fuzdev/fuz_repos/operations_defaults.ts';
import config from '../../gitops.config.ts';

/** @nodocs */
export const task = create_gitops_validate_task(() => ({
	config,
	fs_paths: create_fs_paths(fs),
	repos: spawn.find('repos', REPOS_PROGRAM_OPTIONS)
}));
