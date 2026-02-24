module.exports = {
    name: "jail-ayarla",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner) return message.reply("❌ Sadece sahip!");
        const rol = message.mentions.roles.first();
        if (!rol) return message.reply("❌ Bir rol etiketle.");
        
        await db.set(`jailRole_${message.guild.id}`, rol.id);
        message.reply(`✅ Jail rolü **${rol.name}** olarak kaydedildi.`);
    }
};