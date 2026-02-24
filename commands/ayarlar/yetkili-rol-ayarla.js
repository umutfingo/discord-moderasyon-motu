module.exports = {
    name: "yetkili-rol-ayarla",
    async execute(message, args, client, db) {
        const role = message.mentions.roles.first();
        if (!role) return message.reply("❌ Bir rol etiketle.");

        // Push yerine direkt set kullanarak listeyi sıfırlayıp tek rol yapar
        await db.set(`staffRoles_${message.guild.id}`, [role.id]);
        message.reply(`✅ Yetkili listesi sıfırlandı ve sadece **${role.name}** eklendi.`);
    }
};