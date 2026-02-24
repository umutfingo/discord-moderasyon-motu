module.exports = {
    name: "puan",
    async execute(message, args, client, db) {
        const user = message.mentions.users.first() || message.author;
        const puan = await db.get(`cezaPuani_${user.id}`) || 0;

        message.reply(`📊 **${user.username}** kullanıcısının toplam ceza puanı: **${puan}**`);
    }
};