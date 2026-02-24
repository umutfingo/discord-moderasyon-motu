module.exports = {
    name: "info",
    // Yetki satırı yok, yani herkes kullanabilir
    async execute(message, args, client, db, isOwner) {
        message.reply(`🤖 **Bot Bilgisi**\nSunucu: ${message.guild.name}\nÜye Sayısı: ${message.guild.memberCount}`);
    }
};