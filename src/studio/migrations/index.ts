import * as migration_20261220_090611_initial from './20261220_090611_initial'

export const migrations = [
  {
    up: migration_20261220_090611_initial.up,
    down: migration_20261220_090611_initial.down,
    name: '20261220_090611_initial',
  },
]
