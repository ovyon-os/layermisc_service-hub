import { IssuesLabeledEvent } from '@octokit/webhooks-types';
import { EventType, OvyonOSRepository } from '../github-webhook.const';
import { WebhookContext } from '../github-webhook.model';
import { BaseWebhookHandler } from './base';

export class IssueLinks extends BaseWebhookHandler {
  public allowedEventTypes = [EventType.ISSUES_LABELED];
  public allowedRepositories = [OvyonOSRepository.CORE];

  async handle(context: WebhookContext<IssuesLabeledEvent>) {
    if (!context.payload.label || !context.payload.label.name.startsWith('integration: ')) {
      return;
    }

    const domain = context.payload.label.name.split('integration: ')[1];
    const docLink = `https://www.ovyon.io/integrations/${domain}`;
    const codeLink = `https://github.com/ovyon/core/tree/dev/OvyonOS/components/${domain}`;
    context.scheduleIssueComment({
      handler: 'IssueLinks',
      comment: `[${domain} documentation](${docLink})\n[${domain} source](${codeLink})`,
    });
  }
}
