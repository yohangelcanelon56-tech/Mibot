const { Telegraf } = require('telegraf');
const http = require('http');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => ctx.reply('Hola! Soy tu bot y ya estoy en Render'));
bot.on('text', (ctx) => ctx.reply('Me dijiste: ' + ctx.message.text));

bot.launch();
console.log('Bot prendido');

http.createServer((req, res) => res.end('Bot activo')).listen(process.env.PORT || 3000);
