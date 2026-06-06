// @ts-nocheck
import * as assert from 'assert';

import { extractForumLinks } from '../../../../../services/bots/src/github-webhook/utils/text_parser';

describe('text_parser', () => {
  it('extractForumLinks', async () => {
    assert.deepStrictEqual(
      extractForumLinks(`https://community.ovyon.io/t/example-topic/12456`),
      ['https://community.ovyon.io/t/example-topic/12456'],
    );

    assert.deepStrictEqual(
      extractForumLinks(`\nhttps://community.ovyon.io/t/example-topic/12456  `),
      ['https://community.ovyon.io/t/example-topic/12456'],
    );

    assert.deepStrictEqual(
      extractForumLinks(`HI https://community.ovyon.io/t/example-topic/12456\n  `),
      ['https://community.ovyon.io/t/example-topic/12456'],
    );

    assert.deepStrictEqual(
      extractForumLinks(`[HI](https://community.ovyon.io/t/example-topic/12456)`),
      ['https://community.ovyon.io/t/example-topic/12456'],
    );

    assert.deepStrictEqual(
      extractForumLinks(`HI http://community.ovyon.io/t/example-topic/12456\n  `),
      [],
    );
  });
});
