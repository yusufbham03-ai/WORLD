const TOKEN = process.env.TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;

const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const { DateTime } = require("luxon");

const cities = [
  ["London", "Europe/London"],
  ["Ireland", "Europe/Dublin"],
  ["Canada (Toronto)", "America/Toronto"],
  ["USA (East Coast)", "America/New_York"],
  ["USA (West Coast)", "America/Los_Angeles"]
];

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

let messageId = null;

client.once("ready", async () => {
  const channel = await client.channels.fetch(CHANNEL_ID);

  const updateClock = async () => {
    const embed = new EmbedBuilder()
      .setTitle("🕒 World Clock")
      .setColor(0x2b2d31)
      .setDescription(
        cities.map(([name, zone]) => {
          const time = DateTime.now().setZone(zone);
          const label = time.toFormat("HH:mm");
          const day = time.hasSame(DateTime.now(), "day") ? "" : " (+1 day)";
          return `**${name}** — ${label}${day}`;
        }).join("\n")
      );

    if (!messageId) {
      const msg = await channel.send({ embeds: [embed] });
      messageId = msg.id;
    } else {
      const msg = await channel.messages.fetch(messageId);
      await msg.edit({ embeds: [embed] });
    }
  };

  updateClock();
  setInterval(updateClock, 60_000);
});

client.login(TOKEN);
