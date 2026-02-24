module.exports = {
    name: "autorol",
    async execute(message, args, client, db, isOwner) {
        // Sadece adminler veya sahip ayarlayabilir
        if (!message.member.permissions.has("Administrator") && !isOwner) return;

        const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);

        if (args[0] === "sıfırla") {
            await db.delete(`autorole_${message.guild.id}`);
            return message.reply("🗑️ Oto-rol sistemi kapatıldı.");
        }

        if (!role) return message.reply("❓ Kullanım: `.autorol @Rol` veya `.autorol sıfırla` ");

        await db.set(`autorole_${message.guild.id}`, role.id);
        message.reply(`✅ Sunucuya yeni katılanlara artık **${role.name}** rolü verilecek.`);
    }
};