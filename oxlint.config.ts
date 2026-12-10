import { minimalstuffPreset } from '@minimalstuff/tooling/oxc/lint';

export default minimalstuffPreset({
	subpathImports: true,
	ignorePatterns: ['**/*.md'],
});
