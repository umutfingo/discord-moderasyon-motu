const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('yetkili-sil')
        .setDescription('Bir rolü yetkili (whitelist) listesinden çıkarır.')
        .addRoleOption(opt => opt.setName('rol').setDescription('Çıkarılacak rol').setRequired(true)),
    async execute(interaction, db) {
        let staffRoles = await db.get(`staffRoles_${interaction.guildId}`) || [];
        const role = interaction.options.getRole('rol');

        if (!staffRoles.includes(role.id)) return interaction.reply({ content: "❌ Bu rol zaten yetkili listesinde değil.", ephemeral: true });

        staffRoles = staffRoles.filter(id => id !== role.id);
        await db.set(`staffRoles_${interaction.guildId}`, staffRoles);
        
        return interaction.reply(`🗑️ **${role.name}** rolü yetkili listesinden çıkarıldı.`);
    }
};