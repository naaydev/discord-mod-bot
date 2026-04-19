const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.Members
    ]
});

const MOD_LOG_CHANNEL = 'mod-logs';
const TICKET_CATEGORY = 'Tickets';

client.on('ready', () => {
    console.log(`Bot logged in as ${client.user.tag}`);
    client.user.setActivity('!help for commands');
});

client.on('messageCreate', async (message) => {
    if (message.author.bot || !message.content.startsWith('!')) return;
    
    const args = message.content.slice(1).split(' ');
    const command = args.shift().toLowerCase();
    const member = message.member;
    
    switch (command) {
        case 'help':
            message.channel.send('**Comandos de Moderação:**\n' +
                '!kick @user - Expulsar membro\n' +
                '!ban @user - Banir membro\n' +
                '!mute @user - Silenciar membro\n' +
                '!unmute @user - Desilenciar membro\n' +
                '!warn @user - Advertir membro\n' +
                '!slowmode [tempo] - Modo lento');
            break;
            
        case 'kick':
            if (!member.kickable) return message.reply('Não posso kickar este membro!');
            const kickMember = message.mentions.members.first();
            if (kickMember) {
                await kickMember.kick();
                message.channel.send(`✅ ${kickMember.user.tag} foi kickado!`);
            }
            break;
            
        case 'ban':
            if (!member.bannable) return message.reply('Não posso banir este membro!');
            const banMember = message.mentions.members.first();
            if (banMember) {
                await banMember.ban();
                message.channel.send(`✅ ${banMember.user.tag} foi banido!`);
            }
            break;
            
        case 'mute':
            const muteMember = message.mentions.members.first();
            if (muteMember) {
                const muteRole = message.guild.roles.cache.find(r => r.name === 'Muted');
                if (muteRole) {
                    await muteMember.roles.add(muteRole);
                    message.channel.send(`✅ ${muteMember.user.tag} foi silenciado!`);
                }
            }
            break;
            
        case 'unmute':
            const unmuteMember = message.mentions.members.first();
            if (unmuteMember) {
                const muteRole = message.guild.roles.cache.find(r => r.name === 'Muted');
                if (muteRole) {
                    await unmuteMember.roles.remove(muteRole);
                    message.channel.send(`✅ ${unmuteMember.user.tag} foi desilenciado!`);
                }
            }
            break;
            
        case 'slowmode':
            const time = parseInt(args[0]) || 0;
            message.channel.setRateLimitPerUser(time);
            message.channel.send(`✅ Slowmode definido para ${time} segundos!`);
            break;
            
        case 'clear':
            if (!member.permissions.has('ManageMessages')) return;
            const amount = parseInt(args[0]) || 10;
            await message.channel.bulkDelete(amount, true);
            message.channel.send(`✅ ${amount} mensagens deletadas!`);
            break;
    }
});

client.login(process.env.DISCORD_TOKEN || 'YOUR_TOKEN');
module.exports = client;