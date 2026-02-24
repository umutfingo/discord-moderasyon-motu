module.exports = {
    name: "uyari-sil",
    yetki: "admin", // Sadece adminler silebilir
    async execute(message, args, client, db, isOwner) {
        const user = message.mentions.users.first();
        if (!user) return message.reply("❌ Uyarılarını sıfırlayacağın kişiyi etiketle.");

        await db.delete(`reklamUyari_${user.id}_${message.guild.id}`);
        message.reply(`✅ **${user.tag}** kullanıcısının reklam uyarıları sıfırlandı.`);
    }
};