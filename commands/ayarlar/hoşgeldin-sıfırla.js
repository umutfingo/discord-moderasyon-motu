module.exports = {
    name: "hoşgeldin-sıfırla",
    async execute(message, args, client, db) {
        await db.delete(`welcomeChannel_${message.guild.id}`);
        message.reply("🗑️ Hoşgeldin sistemi devre dışı bırakıldı ve ayarlar sıfırlandı.");
    }
};