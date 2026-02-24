const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Kullanıcının profil resmini gösterir.')
        .addUserOption(opt => opt.setName('kullanıcı').setDescription('Kimin avatarı?')),
    async execute(interaction) {
        const user = interaction.options.getUser('kullanıcı') || interaction.user;
        const embed = new EmbedBuilder()
            .setTitle(`${user.username}#${user.discriminator}`)
            .setImage(user.displayAvatarURL({ dynamic: true, size: 1024 }))
            .setColor("#2b2d31");
        
        return interaction.reply({ embeds: [embed] });
    }
};