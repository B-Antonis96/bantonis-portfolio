from telegram import Bot, Chat, Update, User

telegram_bot = Bot(token=settings["bot_token"])


def check_full(user: User, chat: Chat) -> bool:
    texter = {
        "name": user.first_name,
        "username": user.username,
        "id": str(user.id),
    }

    for chat_id in settings["permitted_chat_list"]:
        if chat.id != int(chat_id):
            continue

        for permitted_user in settings["permitted_user_list"]:
            if texter == permitted_user:
                return True

    return False


async def check_user(update: Update) -> bool:
    user = update.effective_user
    chat = update.effective_chat

    access = check_full(user, chat)

    if access:
        log(f"Access granted\nUserID: {user.id}\nUserName: {user.username}\nChatID: {chat.id}")
        return True

    await update.message.reply_text(
        text="❌ Access denied. This bot does not operate for your account. ❌"
    )

    await telegram_bot.ban_chat_member(
        chat_id=chat.id,
        user_id=user.id,
    )

    await telegram_bot.send_message(
        chat_id=settings["admin_chat_id"],
        text=(
            f"Unknown user tried to access the Home Telegram Bot.\n\n"
            f"Name: {user.name}\n"
            f"Username: {user.username}\n"
            f"User ID: {user.id}\n"
            f"Chat ID: {chat.id}"
        ),
    )

    log(f"Access denied\nUserID: {user.id}\nUserName: {user.username}\nChatID: {chat.id}")

    return False