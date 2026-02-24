module.exports = {
    name: "unban",
    yetki: "admin",
    async execute(message, args, client, db, isOwner) {
        const id = args[0];
        if (!id) return message.reply("❌ Yasağı kaldırılacak kişinin ID'sini gir.");

        try {
            await message.guild.members.unban(id);
            message.reply(`✅ <@${id}> ID'li kullanıcının yasağı kaldırıldı.`);
        } catch {
            message.reply("❌ Bu ID'ye sahip bir yasaklama kaydı bulunamadı.");
        }
    }
};