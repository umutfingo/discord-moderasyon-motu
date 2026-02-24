module.exports = {
    name: "unmute",
    yetki: "mod",
    async execute(message, args, client, db, isOwner) {
        const user = message.mentions.members.first();
        if (!user) return message.reply("❌ Susturması açılacak kişiyi etiketle.");
        await user.timeout(null);
        message.reply(`✅ **${user.user.tag}** susturması kaldırıldı.`);
    }
};