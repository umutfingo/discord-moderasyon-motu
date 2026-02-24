module.exports = {
    name: "log-ayarla",
    async execute(message, args, client, db, isOwner) {
        if (!isOwner) return message.reply("❌ Bu ayarı sadece **Bot Sahibi** yapabilir.");
        
        const kanal = message.mentions.channels.first();
        if (!kanal) return message.reply("❓ Kullanım: `.log-ayarla #kanal` ");

        await db.set(`logChannel_${message.guild.id}`, kanal.id);
        
        message.reply(`✅ **Premium Log Sistemi** aktif edildi! Artık tüm giriş-çıkışlar ve mesaj kayıtları ${kanal} kanalına düşecek.`);
    }
};