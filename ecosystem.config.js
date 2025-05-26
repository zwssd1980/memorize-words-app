module.exports = {
  apps: [
    {
      name: 'english-memorize-words-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      env: {
        PORT: 6903,
        NODE_ENV: 'production',
        HOST: '0.0.0.0'  // 添加这一行
      },
    },
  ],
};