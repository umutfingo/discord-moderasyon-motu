module.exports = {
    name: "yetkili-ekle",
    async execute(message, args, client, db) {
        const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);
        if (!role) return message.reply("❌ Bir rol etiketlemelisin.");

        await db.push(`staffRoles_${message.guild.id}`, role.id);
        message.reply(`✅ **${role.name}** rolü whitelist listesine eklendi.`);
    }
};