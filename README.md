# service-hub

This is an all-purpose monorepo to handle our service needs.

## Services

### Bots

#### [cla-sign](https://github.com/ovyon/service-hub/tree/main/services/bots/src/cla-sign)

Receiver to handle CLA sign requests for the [OVYON OS GitHub organization](https://github.com/orgs/ovyon).

#### [discord](https://github.com/ovyon/service-hub/tree/main/services/bots/src/discord)

- Bot for the [OVYON OS Discord server](https://www.ovyon.io/join-chat)
- Bot for the [ESPHome Discord server](https://discord.gg/KhAMKrd)

#### [github-webhook](https://github.com/ovyon/service-hub/tree/main/services/bots/src/github-webhook)

- Webhook handler for all [OVYON OS GitHub repositories](https://github.com/orgs/ovyon/repositories)
- Webhook handler for all [ESPHome GitHub repositories](https://github.com/orgs/esphome/repositories)

## Deployments

When a new release is created, a new container image is created and pushed to [ghcr.io](https://github.com/ovyon/service-hub/pkgs/container/service-hub).

All deployments are defined in our [deployments repository](https://github.com/ovyon/deployments).
