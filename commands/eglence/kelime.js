module.exports = {
    name: "kelime-oyunu",
    async execute(message, args, client, db) {
        if (!message.member.permissions.has("Administrator")) return message.reply("❌ Yetkiniz yok.");
        const kanal = message.mentions.channels.first() || message.channel;
        await db.set(`kelime_kanal_${message.guild.id}`, kanal.id);
        message.reply(`✅ Kelime oyunu kanalı ${kanal} olarak ayarlandı!`);
    }
};