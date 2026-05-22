import test from 'ava';

let cleanupCounter = 0;

test.cleanup(() => {
	cleanupCounter++;
});

test('first cleanup-aware test', t => {
	t.is(cleanupCounter, 1);
});

test('second cleanup-aware test', t => {
	t.is(cleanupCounter, 3);
});

test.after.always(t => {
	t.is(cleanupCounter, 4);
});
