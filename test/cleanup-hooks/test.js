import test from '@ava/test';

import {cwd, fixture} from '../helpers/exec.js';

test('test.cleanup() runs before and after each test', async t => {
	const result = await fixture([], {cwd: cwd()});

	t.is(result.stats.failed.length, 0);
	t.is(result.stats.failedHooks.length, 0);
	t.deepEqual(
		result.stats.passed.map(({title}) => title).sort(),
		['first cleanup-aware test', 'second cleanup-aware test'],
	);
});
