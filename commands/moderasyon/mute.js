module.exports = {
    name: "mute",
    async execute(message, args, client, db, isOwner) {
        if (!message.member.permissions.has("ModerateMembers") && !isOwner) return message.reply("❌ Yetkin yok.");
        const hedef = message.mentions.members.first();
        if (!hedef) return message.reply("❌ Birini etiketle.");

        await hedef.timeout(15 * 60 * 1000, "Mute");
        await db.push(`sicil_${hedef.id}`, { tur: "MUTE", sebep: "Susturma", yetkili: message.author.id, tarih: new Date().toLocaleString('tr-TR') });
        await db.add(`cezapuan_${hedef.id}`, 15);
        message.reply(`🔇 **${hedef.user.tag}** 15 dakika susturuldu. (+15 Puan)`);
    }
};