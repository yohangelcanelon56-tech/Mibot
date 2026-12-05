const { Telegraf } = require('telegraf');
const bot = new Telegraf('9132716373:AAEeSJxk-prK7F4LQLWPLWavZr4cMku8BsE);
bot.start((ctx) => ctx.reply('Hola! Soy tu bot, ya estoy vivo'));
bot.on('text', (ctx) => ctx.reply('Me dijiste: ' + ctx.message.text));
bot.launch();
console.log('Bot prendido');
