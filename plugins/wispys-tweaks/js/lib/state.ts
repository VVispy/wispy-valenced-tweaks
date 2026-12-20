import { DEFAULTS } from '../defaults'
import type { JsonStorage } from '@valenced/json-storage'
import type { TweaksSettings } from '../types'

let storage: JsonStorage<TweaksSettings> | undefined

export function setStorage(handle: JsonStorage<TweaksSettings>) {
	storage = handle
}

/** The current settings, for code outside React. */
export function getSettings(): TweaksSettings {
	return { ...DEFAULTS, ...(storage?.cache ?? {}) }
}

/** The current settings, re-rendering the component when they change. */
export function useSettings(): TweaksSettings {
	return { ...DEFAULTS, ...storage?.use() }
}
