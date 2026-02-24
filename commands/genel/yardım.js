const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const path = require("path");

module.exports = {
    name: "yardım",
    async execute(message, args, client) {
        const prefix = client.prefix;
        const commandsPath = path.join(__dirname, ".."); 
        const commandFolders = fs.readdirSync(commandsPath);

        if (!args[0]) {
            const embed = new EmbedBuilder()
                .setTitle(`Yardım Menüsü`)
                .setDescription(`Kategorileri görmek için: \`${prefix}yardım <kategori>\``)
                .setColor("Blue");

            commandFolders.forEach(folder => {
                const files = fs.readdirSync(path.join(commandsPath, folder)).filter(f => f.endsWith(".js"));
                embed.addFields({ 
                    name: `${folder.toUpperCase()}`, 
                    value: `\`${prefix}yardım ${folder}\` (${files.length} Komut)`, 
                    inline: true 
                });
            });
            return message.reply({ embeds: [embed] });
        }

        const folderName = args[0].toLowerCase();
        if (!commandFolders.includes(folderName)) {
            return message.reply(`${client.emojiler.red} Kategori bulunamadı.`);
        }

        const files = fs.readdirSync(path.join(commandsPath, folderName)).filter(f => f.endsWith(".js"));
        const list = files.map(f => `\`${prefix}${f.split(".js")[0]}\``).join(", ");

        const katEmbed = new EmbedBuilder()
            .setTitle(`${folderName.toUpperCase()} Komutları`)
            .setDescription(list || "İçerik bulunmuyor.")
            .setColor("Random");

        message.reply({ embeds: [katEmbed] });
    }
};