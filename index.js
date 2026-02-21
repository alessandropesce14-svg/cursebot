require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

const CHANNEL_ID = process.env.CHANNEL_ID;

// 5–6 volte all'ora → ogni 10–12 minuti
const MIN_SEC = 600;
const MAX_SEC = 720;

const opener = ["Porco", "Boia", "Dannato", "Maledetto", "Sciagurato"];
const creature = ["elfo", "lycan", "vampiro", "troll", "goblin", "drago"];
const modifier = ["lunare", "marcio", "delle fogne", "zoppo", "del crepuscolo"];
const closer = [
  "ti crashi il gioco al 99%.",
  "ti si corrompa il salvataggio.",
  "ti venga il ping a 999.",
  "ti si incastri l’USB per sempre.",
  "ti lagghi sul boss finale."
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateCurse() {
  return `${pick(opener)} ${pick(creature)} ${pick(modifier)}, ${pick(closer)}`;
}

function nextDelay() {
  return (MIN_SEC + Math.random() * (MAX_SEC - MIN_SEC)) * 1000;
}

async function sendCurse() {
  const channel = await client.channels.fetch(CHANNEL_ID).catch(() => null);
  if (!channel) {
    console.log("Canale non trovato.");
    return;
  }
  channel.send(generateCurse());
}

function schedule() {
  setTimeout(async () => {
    await sendCurse();
    schedule();
  }, nextDelay());
}

client.once("ready", async () => {
  console.log(`✅ Online come ${client.user.tag}`);
  await sendCurse();
  schedule();
});

client.login(process.env.DISCORD_TOKEN);