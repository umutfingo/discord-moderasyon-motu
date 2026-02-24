const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: "info",
    async execute(message, args) {
        const user = message.mentions.users.first() || message.author;
        const member = message.guild.members.cache.get(user.id);

        const embed = new EmbedBuilder()
            .setColor("#2b2d31")
            .setAuthor({ name: user.tag, iconURL: user.displayAvatarURL() })
            .addFields(
                { name: "Hesap Açılış", value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: true },
                { name: "Sunucuya Katılış", value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true }
            )
            .setThumbnail(user.displayAvatarURL());

        message.reply({ embeds: [embed] });
    }
};