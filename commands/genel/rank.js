const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "rank",
    aliases: ["seviye", "level", "xp"],
    kategori: "genel", // Dinamik yardım menüsünde gözükmesi için şart
    description: "Mevcut seviyenizi ve XP durumunuzu gösterir.",
    async execute(message, args, client, db) {
        // Birini etiketlerse onun, etiketlemezse kendisinin seviyesine bakar
        const hedef = message.mentions.users.first() || message.author;
        
        // Veritabanından verileri çekiyoruz
        let xp = await db.get(`xp_${hedef.id}_${message.guild.id}`) || 0;
        let lvl = await db.get(`level_${hedef.id}_${message.guild.id}`) || 1;
        
        // Bir sonraki seviye için gereken XP hesaplaması (index.js ile aynı mantık)
        let gerekenXP = lvl * lvl * 100;
        
        // Görsel ilerleme çubuğu (opsiyonel ama şık durur)
        const barUzunlugu = 10;
        const doluluk = Math.floor((xp / gerekenXP) * barUzunlugu);
        const bar = "🟦".repeat(doluluk) + "⬜".repeat(barUzunlugu - doluluk);

        const embed = new EmbedBuilder()
            .setColor("#5865F2")
            .setAuthor({ name: `${hedef.username} - Seviye Bilgisi`, iconURL: hedef.displayAvatarURL({ dynamic: true }) })
            .setThumbnail(hedef.displayAvatarURL({ dynamic: true, size: 1024 }))
            .addFields(
                { name: "📊 Seviye", value: `\`${lvl}\``, inline: true },
                { name: "✨ Mevcut XP", value: `\`${xp} / ${gerekenXP}\``, inline: true },
                { name: "📈 İlerleme", value: `${bar} **%${Math.floor((xp / gerekenXP) * 100)}**` }
            )
            .setFooter({ text: "Mesaj yazarak XP kazanmaya devam et!", iconURL: client.user.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};