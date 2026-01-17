module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'nativewind/babel',
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './src',
            '@/data': './src/data',
            '@/types': './src/types',
            '@/store': './src/store',
            '@/utils': './src/utils',
            '@/components': './src/components',
            '@/theme': './src/theme',
          },
        },
      ],
    ],
  };
};

