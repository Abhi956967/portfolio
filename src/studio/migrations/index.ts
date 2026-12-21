import * as migration_20261220_090611_initial from './20261220_090611_initial';
import * as migration_20261220_172737_content_collections from './20261220_172737_content_collections';
import * as migration_20261220_175156_content_globals from './20261220_175156_content_globals';
import * as migration_20261220_181228_featured_default from './20261220_181228_featured_default';
import * as migration_20261220_183251_demo_length from './20261220_183251_demo_length';
import * as migration_20261221_121230_rate_limits from './20261221_121230_rate_limits';
import * as migration_20261221_132716_contact_inbox from './20261221_132716_contact_inbox';

export const migrations = [
  {
    up: migration_20261220_090611_initial.up,
    down: migration_20261220_090611_initial.down,
    name: '20261220_090611_initial',
  },
  {
    up: migration_20261220_172737_content_collections.up,
    down: migration_20261220_172737_content_collections.down,
    name: '20261220_172737_content_collections',
  },
  {
    up: migration_20261220_175156_content_globals.up,
    down: migration_20261220_175156_content_globals.down,
    name: '20261220_175156_content_globals',
  },
  {
    up: migration_20261220_181228_featured_default.up,
    down: migration_20261220_181228_featured_default.down,
    name: '20261220_181228_featured_default',
  },
  {
    up: migration_20261220_183251_demo_length.up,
    down: migration_20261220_183251_demo_length.down,
    name: '20261220_183251_demo_length',
  },
  {
    up: migration_20261221_121230_rate_limits.up,
    down: migration_20261221_121230_rate_limits.down,
    name: '20261221_121230_rate_limits',
  },
  {
    up: migration_20261221_132716_contact_inbox.up,
    down: migration_20261221_132716_contact_inbox.down,
    name: '20261221_132716_contact_inbox'
  },
];
