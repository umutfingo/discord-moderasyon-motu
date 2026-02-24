module.exports = {
    name: "kick",
    async execute(message, args, client, db, isOwner) {
        if (!message.member.permissions.has("KickMembers") && !isOwner) return message.reply("❌ Yetkin yok.");
        const hedef = message.mentions.members.first();
        const sebep = args.slice(1).join(" ") || "Sebep belirtilmedi";
        if (!hedef) return message.reply("❌ Birini etiketle.");

        await hedef.kick(sebep);
        const ceza = { tur: "KICK", sebep, yetkili: message.author.id, tarih: new Date().toLocaleString('tr-TR') };
        await db.push(`sicil_${hedef.id}`, ceza);
        await db.add(`cezapuan_${hedef.id}`, 10); // Kick 10 puan
        message.channel.send(`✅ **${hedef.user.tag}** atıldı. (+10 Ceza Puanı)`);
    }
};