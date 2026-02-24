module.exports = {
    name: "welcome-kanal",
    aliases: ["hoşgeldin-ayarla"],
    async execute(message, args, client, db) {
        if (!message.member.permissions.has("Administrator")) return message.reply(`${client.emojiler.red} Yetkin yok.`);
        const kanal = message.mentions.channels.first();
        if (!kanal) return message.reply(`${client.emojiler.uyari} Bir kanal etiketle.`);

        await db.set(`welcomekanal_${message.guild.id}`, kanal.id);
        message.reply(`${client.emojiler.onay} Hoş geldin kanalı ${kanal} olarak ayarlandı.`);
    }
};