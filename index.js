require("dotenv").config();
const { Client, GatewayIntentBits, Partials, Collection, ActivityType, Events, EmbedBuilder } = require("discord.js");
const { joinVoiceChannel } = require('@discordjs/voice'); 
const { QuickDB } = require("quick.db");
const fs = require("fs");
const path = require("path");

const db = new QuickDB();
const SAHIP_ID = "1076894562305454090"; 
const SES_KANAL_ID = "1471646563116912802"; 
const SUNUCU_ID = "1269325180283519017"; 

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent, 
        GatewayIntentBits.GuildMembers, 
        GatewayIntentBits.GuildVoiceStates, 
        GatewayIntentBits.GuildMessageReactions
    ],
    partials: [Partials.Channel, Partials.Message, Partials.Reaction, Partials.User]
});

// Sadece senin istediğin emojiler
client.emojiler = {
    onay: "<a:green_tick:1471956421691179008>", 
    red: "<a:red_tick:1471956367450439845>",
    uyari: "<a:emoji32:1276239073706774620>"
};

client.commands = new Collection();
client.prefix = ".";

const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);
for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const command = require(path.join(commandsPath, file));
        if (command.name) client.commands.set(command.name, command);
    }
}

client.once(Events.ClientReady, (c) => {
    console.log(`${c.user.tag} Aktif!`);
    const kanal = client.channels.cache.get(SES_KANAL_ID);
    if (kanal) joinVoiceChannel({ channelId: kanal.id, guildId: SUNUCU_ID, adapterCreator: kanal.guild.voiceAdapterCreator, selfDeaf: true });
    client.user.setActivity(`${client.prefix}yardım`, { type: ActivityType.Watching });
});

client.on(Events.GuildMemberAdd, async (member) => {
    const rolId = await db.get(`otorol_${member.guild.id}`);
    if (rolId) member.roles.add(rolId).catch(() => {});

    const welcomeKanalId = await db.get(`welcomekanal_${member.guild.id}`);
    if (welcomeKanalId) {
        const kanal = member.guild.channels.cache.get(welcomeKanalId);
        if (kanal) {
            const embed = new EmbedBuilder()
                .setColor("#5865F2")
                .setTitle(`${client.emojiler.onay} Hoş Geldin!`)
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setDescription(`Selam ${member}! Sunucumuza hoş geldin.\nSeninle birlikte **${member.guild.memberCount}** kişi olduk!`)
                .setFooter({ text: `${member.guild.name}` })
                .setTimestamp();

            kanal.send({ content: `${client.emojiler.onay} Hoş geldin ${member}!`, embeds: [embed] });
        }
    }
});

client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot || !message.guild) return;
    if (message.content.includes("discord.gg") || message.content.includes(".com")) {
        if (!message.member.permissions.has("Administrator")) {
            await message.delete().catch(() => {});
            return message.channel.send(`${client.emojiler.uyari} Reklam yasak!`).then(m => setTimeout(() => m.delete(), 3000));
        }
    }
    if (!message.content.startsWith(client.prefix)) return;
    const args = message.content.slice(client.prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = client.commands.get(commandName) || client.commands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));
    if (command) {
        try { await command.execute(message, args, client, db, message.author.id === SAHIP_ID); } catch (e) { console.error(e); }
    }
});

client.login(process.env.TOKEN);