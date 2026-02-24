const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "top",
    aliases: ["leaderboard", "sıralama"],
    async execute(message, args, client, db) {
        // Tüm verileri çekip sıralamak biraz zordur, en basit mantıkla:
        const allData = await db.all();
        const serverData = allData.filter(d => d.id.startsWith(`level_`) && d.id.endsWith(`_${message.guild.id}`));

        const sorted = serverData.sort((a, b) => b.value - a.value).slice(0, 10);
        
        let desc = "";
        for (let i = 0; i < sorted.length; i++) {
            const userId = sorted[i].id.split("_")[1];
            const user = client.users.cache.get(userId) || "Bilinmeyen Kullanıcı";
            desc += `**${i + 1}.** ${user} - Seviye: \`${sorted[i].value}\` \n`;
        }

        const embed = new EmbedBuilder()
            .setColor("#FEE75C")
            .setTitle(`🏆 ${message.guild.name} Seviye Sıralaması`)
            .setDescription(desc || "Henüz kimse seviye atlamamış.")
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};