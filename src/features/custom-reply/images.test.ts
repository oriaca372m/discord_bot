import type { Message } from 'discord.js'
import { expect, test, vi } from 'vitest'

import { Images } from '#/features/custom-reply/images.ts'
import type { FeatureGlobalConfig } from 'Src/features/global-config'
import type { ObjectStorage } from 'Src/object-storage'

test('images remove で指定した画像だけが一覧とストレージから消えること', async () => {
	const unlink = vi.fn()
	const storage = {
		mkdir: vi.fn(),
		readDir: async () => ['aa.png', 'bb.png', 'cc.png'],
		unlink,
	} as unknown as ObjectStorage
	const images = new Images({ send: vi.fn() } as unknown as FeatureGlobalConfig)
	await images.init(storage)

	await images.removeCommand(['bb.png'], {} as Message)

	expect(images.images).toEqual(['aa.png', 'cc.png'])
	expect(unlink).toHaveBeenCalledExactlyOnceWith('bb.png')
})
