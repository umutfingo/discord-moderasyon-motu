module.exports = {
    name: "clear",
    yetki: "mod",
    async execute(message, args, client, db, isOwner) {
        const miktar = parseInt(args[0]);
        if (!miktar || miktar < 1 || miktar > 100) return message.reply("❌ 1-100 arası bir miktar belirt.");
        await message.channel.bulkDelete(miktar, true);
        message.channel.send(`🧹 **${miktar}** adet mesaj silindi.`).then(m => setTimeout(() => m.delete(), 5000));
    }
};