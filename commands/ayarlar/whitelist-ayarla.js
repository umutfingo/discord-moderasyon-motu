module.exports = {
    name: "whitelist-ayarla",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner) return message.reply("❌ Bu komutu sadece **Bot Sahibi** kullanabilir.");
        const rol = message.mentions.roles.first();
        if (!rol) return message.reply("❓ Kullanım: `.whitelist-ayarla @Rol` ");

        await db.push(`whitelist_${message.guild.id}`, rol.id);
        message.reply(`✅ **${rol.name}** rolü koruma sistemlerinden muaf tutuldu (Whitelist eklendi).`);
    }
};