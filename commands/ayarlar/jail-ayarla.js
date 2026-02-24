module.exports = {
    name: "hoşgeldin-ayarla",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner && !message.member.permissions.has("Administrator")) return;

        const kanal = message.mentions.channels.first();
        if (!kanal) return message.reply("❌ Lütfen mesajların gideceği kanalı etiketle. Örnek: `.hoşgeldin-ayarla #gelen-giden` ");

        await db.set(`hgChannel_${message.guild.id}`, kanal.id);
        message.reply(`✅ Hoş geldin kanalı ${kanal} olarak ayarlandı.`);
    }
};