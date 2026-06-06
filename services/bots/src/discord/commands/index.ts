import { DiscordGuild } from '../discord.const';
import { CommandsCommon } from './common';
import { CommandsEsphome } from './esphome';
import { CommandsOvyonOS } from './ovyon';

export const DiscordCommands = {
  common: CommandsCommon,
  [DiscordGuild.ESPHOME]: CommandsEsphome,
  [DiscordGuild.ovyon]: CommandsOvyonOS,
};
