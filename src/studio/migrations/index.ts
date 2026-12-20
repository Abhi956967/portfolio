import * as migration_20261220_090611_initial from './20261220_090611_initial';
import * as migration_20261220_172737_content_collections from './20261220_172737_content_collections';

export const migrations = [
  {
    up: migration_20261220_090611_initial.up,
    down: migration_20261220_090611_initial.down,
    name: '20261220_090611_initial',
  },
  {
    up: migration_20261220_172737_content_collections.up,
    down: migration_20261220_172737_content_collections.down,
    name: '20261220_172737_content_collections'
  },
];
