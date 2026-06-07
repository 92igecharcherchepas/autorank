const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent
    ]
});

const TOKEN = '';
const ROLE_NAME = '🏴・Membre SΛNTΛNΛ';

client.on('ready', () => {
    console.log(`${client.user.tag} connecté`);
});

client.on('messageCreate', async (message) => {

    // Ignore les bots
    if (message.author.bot) return;

    // Vérifie SEULEMENT si le bot est ping
    const botPinged = message.mentions.users.has(client.user.id);

    if (!botPinged) return;

    const member = message.member;
    const pseudo = member.displayName.toUpperCase();

    // Vérifie SΛNTΛNΛ dans le pseudo
    if (!pseudo.includes('STN')) return;

    const role = message.guild.roles.cache.find(
        r => r.name === ROLE_NAME
    );

    if (!role) return;

    // Déjà le rôle
    if (member.roles.cache.has(role.id)) return;

    try {

        await member.roles.add(role);

        message.reply(` ${member} role SΛNTΛNΛ donné`);

    } catch (err) {

        console.log(err);

    }

});

client.login(TOKEN);