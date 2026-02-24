module.exports = {
    name: "zar",
    aliases: ["zarat"],
    async execute(message) {
        const sayi = Math.floor(Math.random() * 6) + 1;
        message.reply(`🎲 Zar attın ve **${sayi}** geldi!`);
    }
};