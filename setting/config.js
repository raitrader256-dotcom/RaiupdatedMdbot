const fs = require('fs')

// RAI MD BOT Configuration
global.owner = ["50367503899"] // Primary Owner Number
global.ownerNumber = "50367503899"
global.botName = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.botname = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.BOT_NAME = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.ownername = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.OWNER_NAME = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.creatorName = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.author = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.packname = "𝐑𝐀𝐈 𝐌𝐃"
global.footer = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"
global.bankowner = "𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓"

global.status = true // public
global.xprefix = '.'
global.prefa = ['.']
global.themeemoji = '🤞'
global.location = "Pakistan"

// Media & Links
global.thumbnail = 'https://files.catbox.moe/zixflb.png'
global.startimage = 'https://files.catbox.moe/zixflb.png'
global.gambar = "https://files.catbox.moe/zixflb.png"
global.richpp = 'https://files.catbox.moe/zixflb.png'
global.link = "https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3mI"
global.wagc = 'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m'
global.whatsappChannel = 'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m'
global.autoFollowChannels = [
    'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m',
    'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m',
    'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m'
]
global.channelLinks = {
    official: 'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m',
    agency: 'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m',
    aiImages: 'https://whatsapp.com/channel/0029Vb9Pxz2JUM2ddwDfpg3m'
}

// Telegram
global.tgOwnerId = "6991677802"
global.tgJoinChannel = "@raibaning_proof"
global.tgJoinLink = "https://t.me/raibaning_proof"

// Messages
global.mess = {
    wait: "⏳ Processing... Please wait.",
    success: "✅ *SUCCESS BY 𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓*",
    on: "✅ *𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓 ACTIVE*",
    off: "❌ *𝐑𝐀𝐈 𝐌𝐃 𝐁𝐎𝐓 OFFLINE*",
    prem: "💎 *This is a PREMIUM feature.*",
    query: {
        text: "Please provide text!",
        link: "Please provide a link!",
    },
    error: {
        fitur: "Sorry, this feature is currently having issues.",
    },
    only: {
        group: "This command can only be used in groups!",
        private: "This command can only be used in private chats!",
        owner: "This command is restricted to the OWNER only!",
        admin: "This command is restricted to ADMINS only!",
        badmin: "Please make the bot an admin first!",
        premium: "This feature is for PREMIUM users only!"
    }
}

// Bot Settings
global.autoRecording = false
global.autoTyping = false
global.autoread = false
global.autobio = true
global.anti92 = false 
global.autoswview = true

let file = require.resolve(__filename)
fs.watchFile(file, () => {
    fs.unwatchFile(file)
    console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
    delete require.cache[file]
    require(file)
})
