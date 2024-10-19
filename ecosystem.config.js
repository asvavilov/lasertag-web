module.exports = {
  apps : [{
    name: 'bot-app',
    script: 'node server.js',
    watch: ['dist/spa'],
    time: true,
  }]
};
