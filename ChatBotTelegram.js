const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const firstName = msg.from.first_name;

    const welcomeMessage = `<b>Привет, октагон!</b>\n\nИ я приветствую тебя, ${firstName}!`;
    
    bot.sendMessage(chatId, welcomeMessage, { 
        parse_mode: 'HTML',
        reply_markup: {
            keyboard: [
                ['/help', '/info'],
                ['avtor']
            ],
            resize_keyboard: true,
            one_time_keyboard: false
        }
    });
});

console.log('=== OCTAGON_BOT ЗАПУЩЕН ===');
console.log('1. Найдите бота в Telegram');
console.log('2. Напишите /start');
console.log('3. Получите приветствие "Привет, октагон!"');



process.once('SIGINT', () => {
    console.log('\n=== ЗАВЕРШЕНИЕ РАБОТЫ БОТА ===');
    bot.stopPolling();
    db.end();
    process.exit(0);
});
