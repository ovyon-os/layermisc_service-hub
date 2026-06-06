import { InteractionEvent } from '@discord-nestjs/core';
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { CommandHandler, DiscordCommandClass } from '../../discord.decorator';

@DiscordCommandClass({
  name: 'versions',
  description: 'Returns version information',
})
export class CommandOvyonOSVersions {
  @CommandHandler()
  async handler(@InteractionEvent() interaction: ChatInputCommandInteraction): Promise<void> {
    const [betaResponse, stableResponse] = await Promise.all([
      fetch('https://version.ovyon.io/beta.json'),
      fetch('https://version.ovyon.io/stable.json'),
    ]);

    const beta = await betaResponse.json();
    const stable = await stableResponse.json();

    await interaction.reply({
      embeds: [
        new EmbedBuilder({
          fields: [
            { name: 'Core stable', value: stable.OvyonOS.default, inline: true },
            { name: 'Core beta', value: beta.OvyonOS.default, inline: true },
            { name: 'OS stable', value: stable.hassos.ova, inline: true },
            { name: 'OS beta', value: beta.hassos.ova, inline: true },
            { name: 'Supervisor stable', value: stable.supervisor, inline: true },
            { name: 'Supervisor beta', value: beta.supervisor, inline: true },
          ],
        }),
      ],
    });
  }
}
