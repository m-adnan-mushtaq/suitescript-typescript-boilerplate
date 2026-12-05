const SuiteCloudJestConfiguration = require('@oracle/suitecloud-unit-testing/jest-configuration/SuiteCloudJestConfiguration');

// Base config from Oracle's SDK: maps every `N/*` import to its mock stub and
// transforms those AMD stubs into CommonJS so Jest can run them.
const base = SuiteCloudJestConfiguration.build({
  projectFolder: 'src',
  projectType: SuiteCloudJestConfiguration.ProjectType.ACP,
});

module.exports = {
  ...base,
  transform: {
    ...base.transform,
    // TypeScript source + tests are compiled to CommonJS by ts-jest
    // (Jest can't run the `module: amd` build output directly).
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.test.json' }],
  },
  moduleNameMapper: {
    ...base.moduleNameMapper,
    // Resolve `@Helpers/*` in tests, mirroring tsconfig `paths`.
    '^@Helpers/(.*)$': '<rootDir>/src/FileCabinet/SuiteScripts/Common/libs/$1',
  },
  testMatch: ['**/__tests__/**/*.test.ts'],
};
