import { prisma } from "../lib/prisma.js";

async function findMessageById(messageId) {
  try {
    const message = await prisma.message.findUnique({
      where: {
        id: Number(messageId),
      },
      include: {
        sender: true,
      },
    });

    return message;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function findAllMessages(chatId) {
  try {
    const chats = await prisma.chat.findUnique({
      where: {
        id: Number(chatId),
      },
      include: {
        members: true,
        messages: {
          orderBy: {
            date: "asc",
          },
        },
      },
    });

    return chats;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function createMessage(message, userId, chatId, imageUrl) {
  try {
    const newMessage = await prisma.message.create({
      data: {
        message,
        image: imageUrl,
        senderId: Number(userId),
        chatId: Number(chatId),
      },
    });
    // update chat last message date
    await prisma.chat.update({
      where: {
        id: Number(chatId),
      },
      data: {
        lastMessageAt: new Date(),
      },
    });

    return newMessage;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function updateMessage(messageId, message, imageUrl) {
  try {
    const updatedMessage = await prisma.message.update({
      where: {
        id: Number(messageId),
      },
      data: {
        message,
        image: imageUrl,
      },
    });
    console.log(updatedMessage);
    await prisma.chat.update({
      where: {
        id: Number(updatedMessage.chatId),
      },
      data: {
        lastMessageAt: new Date(),
      },
    });

    return updatedMessage;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

async function deleteMessage(messageId) {
  try {
    const deletedMessage = await prisma.message.delete({
      where: {
        id: Number(messageId),
      },
    });
    // in the future, show a notification that the user deleted a message
    await prisma.chat.update({
      where: {
        id: Number(deletedMessage.chatId),
      },
      data: {
        lastMessageAt: new Date(),
      },
    });

    return deletedMessage;
  } catch (err) {
    console.error(err);
    throw new Error(err);
  }
}

export {
  findAllMessages,
  findMessageById,
  createMessage,
  updateMessage,
  deleteMessage,
};
