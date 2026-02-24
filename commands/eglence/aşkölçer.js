module.exports = {
    name: "aşkölçer",
    aliases: ["ask", "love"],
    async execute(message, args) {
        const hedef = message.mentions.users.first();
        if (!hedef) return message.reply("💖 Kiminle aşkını ölçeceksin? Birini etiketle.");
        const oran = Math.floor(Math.random() * 101);
        message.reply(`💘 **${message.author.username}** ile **${hedef.username}** arasındaki aşk oranı: **%${oran}**`);
    }
};