const { EmbedBuilder } = require("discord.js");
module.exports = {
    name: "sicil",
    async execute(message, args, client, db) {
        const hedef = message.mentions.users.first() || message.author;
        const gecmis = await db.get(`sicil_${hedef.id}`) || [];
        const puan = await db.get(`cezapuan_${hedef.id}`) || 0;

        const embed = new EmbedBuilder()
            .setTitle(`📜 ${hedef.username} Sicil ve Ceza Puanı`)
            .setColor(puan > 100 ? "Red" : "Blue")
            .addFields({ name: "📊 Toplam Ceza Puanı", value: `\`${puan}\`` })
            .setDescription(gecmis.map((c, i) => `**${i+1}. [${c.tur}]** - ${c.tarih}\nSebep: \`${c.sebep}\` | Yetkili: <@${c.yetkili}>`).join("\n\n") || "Temiz Sicil")
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};