import { DiscordGuild } from '../discord.const';
import { ListenersCommon } from './common';
import { ListenersEsphome } from './esphome';
import { ListenersOvyonOS } from './ovyon';

export const DiscordListeners = {
  common: ListenersCommon,
  [DiscordGuild.ESPHOME]: ListenersEsphome,
  [DiscordGuild.ovyon]: ListenersOvyonOS,
};
