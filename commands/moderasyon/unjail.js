module.exports = {
    name: "unjail",
    yetki: "admin",
    async execute(message, args, client, db, isOwner) {
        const user = message.mentions.members.first();
        if (!user) return message.reply("❌ Çıkarılacak kişiyi etiketle.");

        const eskiRoller = await db.get(`jailsicil_${user.id}`) || [];
        const autoroleId = await db.get(`autorole_${message.guild.id}`);

        if (eskiRoller.length > 0) {
            await user.roles.set(eskiRoller);
        } else if (autoroleId) {
            await user.roles.set([autoroleId]);
        } else {
            await user.roles.set([]);
        }

        await db.delete(`jailsicil_${user.id}`);
        message.reply(`🔓 **${user.user.tag}** tahliye edildi, rolleri iade edildi.`);
    }
};