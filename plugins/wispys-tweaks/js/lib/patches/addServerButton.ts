import { onComponentPatch } from '../modules'
import { getSettings } from '../state'
import type { PluginCleanupApi } from '@valenced/plugins/types'

function hide(args: any[], jsx: any) {
	if (getSettings().addServerButton) return null
	return jsx(...args)
}

export function patchAddServerButton(cleanup: PluginCleanupApi): void {
	// Only the button is removed: other plugins add their own controls to the
	// server list footer, so the footer itself has to stay.
	onComponentPatch(
		cleanup,
		'modules/guilds_bar/native/GuildsBarCreateJoinButton.tsx',
		hide,
		'Hiding the Add a Server button',
	)
	// The Wumpus the server list shows when every server is hidden.
	onComponentPatch(
		cleanup,
		'modules/guilds_bar/native/GuildsBarItemEmptyNUX.tsx',
		hide,
		'Hiding the empty server list Wumpus',
	)
}
