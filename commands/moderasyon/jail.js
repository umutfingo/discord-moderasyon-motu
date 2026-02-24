module.exports = {
    name: "jail",
    async execute(message, args, client, db, isOwner) {
        if (!message.member.permissions.has("ManageRoles") && !isOwner) return message.reply("❌ Yetkin yok.");
        const hedef = message.mentions.members.first();
        if (!hedef) return message.reply("❌ Birini etiketle.");

        const jailRolId = "BURAYA_JAIL_ROL_ID_YAZ";
        await hedef.roles.set([jailRolId]).catch(() => {});
        await db.push(`sicil_${hedef.id}`, { tur: "JAIL", sebep: "Karantina", yetkili: message.author.id, tarih: new Date().toLocaleString('tr-TR') });
        await db.add(`cezapuan_${hedef.id}`, 30);
        message.reply(`⛓️ **${hedef.user.tag}** hapse atıldı. (+30 Puan)`);
    }
};