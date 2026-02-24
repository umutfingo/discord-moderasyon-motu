const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "renk-kur",
    kategori: "ayar",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner && !message.member.permissions.has("Administrator")) return;

        const embed = new EmbedBuilder()
            .setColor("#5865F2")
            .setTitle("🎨 Renk Rolü Seçimi")
            .setDescription(
                "Aşağıdaki emojilere tıklayarak isminizin rengini değiştirebilirsiniz!\n\n" +
                "🔴 **Kırmızı**\n" +
                "🔵 **Mavi**\n" +
                "🟢 **Yeşil**\n" +
                "🟡 **Sarı**\n" +
                "🟣 **Mor**\n" +
                "🟠 **Turuncu**\n" +
                "⚪ **Beyaz**\n" +
                "⚫ **Siyah**\n" +
                "💗 **Pembe**"
            )
            .setFooter({ text: "İstediğiniz zaman emojiyi kaldırıp tekrar seçebilirsiniz." })
            .setImage("https://i.pinimg.com/1200x/58/70/4a/58704a5850a4e3b29ce219fd5715600d.jpg");

        const msg = await message.channel.send({ embeds: [embed] });

        // Emojileri botun sırayla dizmesi
        const emojiler = ["🔴", "🔵", "🟢", "🟡", "🟣", "🟠", "⚪", "⚫", "💗"];
        for (const emoji of emojiler) {
            await msg.react(emoji);
        }
    }
};