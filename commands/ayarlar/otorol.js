const { EmbedBuilder, PermissionsBitField } = require("discord.js");

module.exports = {
    name: "otorol",
    aliases: ["oto-rol", "rol-ayarla"],
    kategori: "moderasyon",
    async execute(message, args, client, db, isOwner) {
        // Yetki Kontrolü
        if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator) && !isOwner) {
            return message.reply(`${client.emojiler.red} Bu komutu kullanmak için **Yönetici** olmalısın.`);
        }

        const rol = message.mentions.roles.first();

        if (!rol) {
            return message.reply(`${client.emojiler.uyari} Lütfen otomatik verilecek rolü etiketle.\nÖrnek: \`.otorol @Üye\``);
        }

        // Veritabanına kaydet
        await db.set(`otorol_${message.guild.id}`, rol.id);

        const embed = new EmbedBuilder()
            .setTitle("✅ İşlem Başarılı")
            .setDescription(`Yeni gelen üyelere artık otomatik olarak **${rol.name}** rolü verilecek.`)
            .setColor("Blue")
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};