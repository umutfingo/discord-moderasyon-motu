module.exports = {
    name: "yetki-ayarla",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner) return message.reply("❌ Bu komutu sadece **Bot Sahibi** kullanabilir.");

        const tip = args[0]; // mod veya admin
        const rol = message.mentions.roles.first();

        if (!["mod", "admin"].includes(tip) || !rol) {
            return message.reply("❓ Kullanım: `.yetki-ayarla mod @Rol` veya `.yetki-ayarla admin @Rol` ");
        }

        // Eski rolleri silip yenisini kaydetmek için set kullanıyoruz
        await db.set(`roles_${tip}_${message.guild.id}`, [rol.id]);
        message.reply(`✅ **${rol.name}** rolü artık sunucuda **${tip.toUpperCase()}** yetkisine sahip.`);
    }
};