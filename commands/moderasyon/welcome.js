module.exports = {
    name: "otorol",
    aliases: ["welcome-rol"],
    async execute(message, args, client, db) {
        if (!message.member.permissions.has("Administrator")) return message.reply(`${client.emojiler.red} Yetkin yok.`);
        const rol = message.mentions.roles.first();
        if (!rol) return message.reply(`${client.emojiler.uyari} Bir rol etiketle.`);

        await db.set(`otorol_${message.guild.id}`, rol.id);
        message.reply(`${client.emojiler.onay} Otorol @**${rol.name}** olarak ayarlandı.`);
    }
};