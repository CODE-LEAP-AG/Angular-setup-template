import { StorybookConfig } from '@analogjs/storybook-angular';
import { UserConfig, mergeConfig } from 'vite';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

const config: StorybookConfig = {
  stories: ['../src/lib/**/*.mdx', '../src/lib/**/*.stories.@(js|jsx|ts|tsx)'],
  core: {
    builder: '@storybook/builder-vite',
  },
  framework: {
    name: '@analogjs/storybook-angular',
    options: {},
  },
  addons: ['@storybook/addon-docs'],
  async viteFinal(config: UserConfig) {
    return mergeConfig(config, {
      plugins: [nxViteTsPaths()],
    });
  },
};

export default config;
