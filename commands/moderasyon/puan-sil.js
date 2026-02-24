module.exports = {
    name: "puan-sil",
    aliases: ["puansil", "ceza-sil"],
    kategori: "moderasyon",
    async execute(message, args, client, db, isOwner) {
        if (!message.member.permissions.has("Administrator") && !isOwner) return message.reply("❌ Bu komutu sadece Yöneticiler kullanabilir.");

        const hedef = message.mentions.users.first();
        const miktar = parseInt(args[1]);

        if (!hedef || isNaN(miktar)) return message.reply("❌ Kullanım: `.puan-sil @üye <miktar>`");

        let mevcutPuan = await db.get(`cezapuan_${hedef.id}`) || 0;
        
        if (miktar > mevcutPuan) {
            await db.set(`cezapuan_${hedef.id}`, 0);
        } else {
            await db.sub(`cezapuan_${hedef.id}`, miktar);
        }

        message.channel.send(`✅ **${hedef.username}** kullanıcısından **${miktar}** ceza puanı silindi. Yeni puanı: \`${await db.get(`cezapuan_${hedef.id}`) || 0}\``);
    }
};