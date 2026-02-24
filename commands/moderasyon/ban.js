module.exports = {
    name: "ban",
    async execute(message, args, client, db, isOwner) {
        if (!message.member.permissions.has("BanMembers") && !isOwner) return message.reply("❌ Yetkin yok.");
        const hedef = message.mentions.members.first();
        if (!hedef) return message.reply("❌ Birini etiketle.");
        const sebep = args.slice(1).join(" ") || "Sebep belirtilmedi";

        await hedef.ban({ reason: sebep });
        await db.add(`gunluk_ban_${message.author.id}`, 1); // Yetkilinin limitini say
        await db.push(`sicil_${hedef.id}`, { tur: "BAN", sebep, yetkili: message.author.id, tarih: new Date().toLocaleString('tr-TR') });
        // Ceza puanı eklemesini sildik.
        message.channel.send(`✅ **${hedef.user.tag}** sunucudan uzaklaştırıldı.`);
    }
};