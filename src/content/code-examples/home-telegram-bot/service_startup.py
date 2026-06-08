import asyncio

import uvicorn
from fastapi import FastAPI
from telegram import Bot
from telegram.ext import Application, CommandHandler

app = FastAPI()
telegram_bot = Bot(token=settings["bot_token"])


async def main() -> None:
    telegram_app = Application.builder().bot(telegram_bot).build()

    telegram_app.add_handler(CommandHandler("hi", say_hello))
    telegram_app.add_handler(CommandHandler("homeaddr", get_home_ip))
    telegram_app.add_handler(CommandHandler("unban", unban_user))

    config = uvicorn.Config(
        app=app,
        host=settings["api_url"],
        port=int(settings["api_port"]),
        use_colors=False,
        reload=False,
    )

    webserver = uvicorn.Server(config)

    async with telegram_app:
        await telegram_app.initialize()
        await telegram_app.start()
        await telegram_app.updater.start_polling(pool_timeout=10)

        await webserver.serve()

        await telegram_app.updater.stop()
        await telegram_app.stop()
        await telegram_app.shutdown()


if __name__ == "__main__":
    asyncio.run(main())