import esbuild from 'esbuild';
import * as fs from 'fs';
import test from 'ava';
import glsl from 'esbuild-plugin-glsl-minify';

// Own file: ava runs each file in a separate process, so the mangler's
// global name counter doesn't leak into the fixture-based tests.

test('mangle never emits GLSL built-ins or reserved words', async t => {
	// Enough identifiers for the name generator to reach `all` (#1000) and `any` (#1065).
	fs.mkdirSync('test/generated', {recursive: true});
	const decls = Array.from({length: 2000}, (_, i) => `float v${i} = 0.0;`);
	fs.writeFileSync('test/generated/many.frag', decls.join('\n'));

	const result = await esbuild.build({
		stdin: {contents: 'import s from "./many.frag"; console.log(s);', resolveDir: 'test/generated'},
		write: false,
		bundle: true,
		format: 'esm',
		plugins: [glsl({minify: true, mangle: true})],
	});

	const output = result.outputFiles[0].text;
	const forbidden = ['all', 'any', 'not', 'equal', 'round', 'trunc', 'half', 'cast', 'this', 'asm', 'uint', 'dFdx', 'fwidth', 'texture'];
	const found = forbidden.filter(id => new RegExp(`float ${id}\\b`).test(output));

	t.deepEqual(found, []);
});
