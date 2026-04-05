import 'dotenv/config'
import { Bot } from 'grammy'

const token = process.env.TELEGRAM_BOT_TOKEN
if (!token) {
  console.error('TELEGRAM_BOT_TOKEN is not set')
  process.exit(1)
}

const bot = new Bot(token)

bot.command('start', async (ctx) => {
  await ctx.reply('Бот маникюр-записи. Подключите Web App-кнопку в следующих задачах.')
})

bot.catch((err) => console.error('grammY error:', err))

void bot.start({
  onStart: (me) => console.log(`Bot @${me.username} started`),
})
