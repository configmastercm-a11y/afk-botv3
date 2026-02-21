// Install minecraft-protocol using npm
const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'Senshi-mc.aternos.me', // أدخل هنا اسم السيرفر الخاص بك
    port: 32144, // أدخل هنا البورت
    username: 'bot_name', // اسم البوت
    version: false, // لتحديد إصدار اللعبة تلقائيًا
  });

  bot.on('spawn', () => {
    console.log('Bot spawned!');
  });

  bot.on('error', (err) => {
    console.log('Bot encountered an error: ', err);
  });

  bot.on('end', () => {
    console.log('Bot disconnected from the server.');
  });

  // يمكن إضافة أمر للـ AFK هنا
  setInterval(() => {
    bot.chat('I am still here to keep the server alive!');
  }, 300000); // البوت هيتكلم كل 5 دقايق
}

createBot();
