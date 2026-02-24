module.exports = {
    name: "mute-rol-ayarla",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner && !message.member.permissions.has("Administrator")) return;

        const rol = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);
        if (!rol) return message.reply("❌ Lütfen mute rolünü etiketle veya ID'sini gir.");

        await db.set(`muteRole_${message.guild.id}`, rol.id);
        message.reply(`✅ Mute rolü başarıyla **${rol.name}** (${rol.id}) olarak ayarlandı.`);
    }
};