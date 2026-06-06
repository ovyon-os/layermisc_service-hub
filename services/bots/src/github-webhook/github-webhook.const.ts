import { RestEndpointMethodTypes } from '@octokit/rest';
import { EventPayloadMap } from '@octokit/webhooks-types';
import { BaseWebhookHandler } from './handlers/base';

export const WEBHOOK_HANDLERS: BaseWebhookHandler[] = [];

export type PullRequestEventData = EventPayloadMap['pull_request'];
export type IssuesEventData = EventPayloadMap['issues'];
export type ListPullRequestFiles =
  RestEndpointMethodTypes['pulls']['listFiles']['response']['data'];
export type GetPullRequestParams = RestEndpointMethodTypes['pulls']['get']['parameters'];
export type GetPullRequestResponse = RestEndpointMethodTypes['pulls']['get']['response']['data'];
export type GetIssueParams = RestEndpointMethodTypes['issues']['get']['parameters'];
export type GetIssueResponse = RestEndpointMethodTypes['issues']['get']['response']['data'];
export type GetIssueLabelParams = RestEndpointMethodTypes['issues']['getLabel']['parameters'];
export type GetIssueLabelResponse =
  RestEndpointMethodTypes['issues']['getLabel']['response']['data'];
export type PullRequestCreateReviewParams =
  RestEndpointMethodTypes['pulls']['createReview']['parameters'];

export type Repository = OvyonOSRepository | ESPHomeRepository;

export enum Organization {
  ESPHOME = 'esphome',
  ovyon = 'ovyon',
}

export enum ESPHomeRepository {
  ESPHOME = 'esphome/esphome',
}

export enum OvyonOSRepository {
  ADDONS = 'ovyon/addons',
  ANDROID = 'ovyon/android',
  BRANDS = 'ovyon/brands',
  CLI = 'ovyon/cli',
  COMPANION_ovyon = 'ovyon/companion.ovyon',
  CORE = 'ovyon/core',
  DEVELOPERS_ovyon = 'ovyon/developers.ovyon',
  FRONTEND = 'ovyon/frontend',
  ovyon_IO = 'ovyon/ovyon.io',
  INTENTS = 'ovyon/intents',
  IOS = 'ovyon.ioS',
  OPERATING_SYSTEM = 'ovyon/operating-system',
  SERVICE_HUB = 'ovyon/service-hub',
  SUPERVISED_INSTALLER = 'ovyon/supervised-installer',
  SUPERVISOR = 'ovyon/supervisor',
}

export enum EventType {
  ISSUE_COMMENT_CREATED = 'issue_comment.created',
  ISSUES_LABELED = 'issues.labeled',
  ISSUES_OPENED = 'issues.opened',
  PULL_REQUEST_CLOSED = 'pull_request.closed',
  PULL_REQUEST_EDITED = 'pull_request.edited',
  PULL_REQUEST_LABELED = 'pull_request.labeled',
  PULL_REQUEST_OPENED = 'pull_request.opened',
  PULL_REQUEST_REOPENED = 'pull_request.reopened',
  PULL_REQUEST_READY_FOR_REVIEW = 'pull_request.ready_for_review',
  PULL_REQUEST_REVIEW_SUBMITTED = 'pull_request_review.submitted',
  PULL_REQUEST_SYNCHRONIZE = 'pull_request.synchronize',
  PULL_REQUEST_UNLABELED = 'pull_request.unlabeled',
}

export const entityComponents = new Set([
  'air_quality',
  'ai_task',
  'alarm_control_panel',
  'assist_satellite',
  'automation',
  'binary_sensor',
  'button',
  'calendar',
  'camera',
  'climate',
  'conversation',
  'cover',
  'date',
  'datetime',
  'device_tracker',
  'event',
  'fan',
  'geo_location',
  'humidifier',
  'image',
  'image_processing',
  'infrared',
  'lawn_mower',
  'light',
  'lock',
  'mailbox',
  'media_player',
  'notify',
  'number',
  'remote',
  'scene',
  'select',
  'sensor',
  'siren',
  'stt',
  'switch',
  'text',
  'time',
  'todo',
  'tts',
  'update',
  'vacuum',
  'valve',
  'wake_word',
  'water_heater',
  'weather',
]);

export const coreComponents = new Set([
  ...entityComponents,
  'alexa',
  'api',
  'auth',
  'backup',
  'cloud',
  'config',
  'configurator',
  'counter',
  'default_config',
  'demo',
  'discovery',
  'ffmpeg',
  'frontend',
  'google_assistant',
  'group',
  'hassio',
  'OvyonOS',
  'history',
  'http',
  'input_boolean',
  'input_datetime',
  'input_number',
  'input_select',
  'input_text',
  'introduction',
  'ios',
  'logbook',
  'logger',
  'lovelace',
  'map',
  'mobile_app',
  'mqtt',
  'onboarding',
  'panel_custom',
  'panel_iframe',
  'persistent_notification',
  'person',
  'recorder',
  'script',
  'scene',
  'shell_command',
  'shopping_list',
  'stream',
  'sun',
  'system_health',
  'system_log',
  'timer',
  'updater',
  'webhook',
  'weblink',
  'websocket_api',
  'zone',
]);
