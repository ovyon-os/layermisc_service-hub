import { DiscordGuild } from '../discord.const';
import { ServicesCommon } from './common';
import { ServicesEsphome } from './esphome';
import { ServicesOvyonOS } from './ovyon';

export const DiscordServices = {
  common: ServicesCommon,
  [DiscordGuild.ESPHOME]: ServicesEsphome,
  [DiscordGuild.ovyon]: ServicesOvyonOS,
};
