const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "adamasmaca",
    kategori: "eğlence",
    async execute(message, args, client, db) {
        const kelimeler = ["discord", "yazılım", "javascript", "sunucu", "moderasyon", "eğlence"];
        const kelime = kelimeler[Math.floor(Math.random() * kelimeler.length)];
        let tahminEdilen = "_".repeat(kelime.length).split("");
        let hatalar = [];
        const maxHata = 6;

        const gorseller = [
            "```\n  +---+\n  |   |\n      |\n      |\n      |\n      |\n=========\n```",
            "```\n  +---+\n  |   |\n  O   |\n      |\n      |\n      |\n=========\n```",
            "```\n  +---+\n  |   |\n  O   |\n  |   |\n      |\n      |\n=========\n```",
            "```\n  +---+\n  |   |\n  O   |\n /|   |\n      |\n      |\n=========\n```",
            "```\n  +---+\n  |   |\n  O   |\n /|\\  |\n      |\n      |\n=========\n```",
            "```\n  +---+\n  |   |\n  O   |\n /|\\  |\n /    |\n      |\n=========\n```",
            "```\n  +---+\n  |   |\n  O   |\n /|\\  |\n / \\  |\n      |\n=========\n```"
        ];

        const msg = await message.channel.send(`🎮 Adam Asmaca Başladı!\n${gorseller[0]}\nKelime: \`${tahminEdilen.join(" ")}\``);

        const filter = m => m.author.id === message.author.id && m.content.length === 1;
        const collector = message.channel.createMessageCollector({ filter, time: 60000 });

        collector.on('collect', m => {
            const harf = m.content.toLowerCase();
            m.delete().catch(() => {});

            if (kelime.includes(harf)) {
                for (let i = 0; i < kelime.length; i++) {
                    if (kelime[i] === harf) tahminEdilen[i] = harf;
                }
            } else {
                if (!hatalar.includes(harf)) hatalar.push(harf);
            }

            const gorselIdx = hatalar.length;
            msg.edit(`${gorseller[gorselIdx]}\nKelime: \`${tahminEdilen.join(" ")}\` | Hatalar: \`${hatalar.join(",")}\``);

            if (!tahminEdilen.includes("_")) {
                collector.stop('win');
            } else if (hatalar.length >= maxHata) {
                collector.stop('lose');
            }
        });

        collector.on('end', (collected, reason) => {
            if (reason === 'win') message.reply(`${client.emojiler.onay} Tebrikler! Kelimeyi bildin: **${kelime}**`);
            else if (reason === 'lose') message.reply(`${client.emojiler.red} Kaybettin! Kelime: **${kelime}**`);
            else message.reply("⏳ Süre doldu.");
        });
    }
};