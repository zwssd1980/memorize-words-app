module.exports = {
  apps: [
    {
      name: 'japan-learning-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      env: {
        PORT: 6901,
        NODE_ENV: 'production',
        HOST: '0.0.0.0'  // 添加这一行
      },
    },
  ],
};