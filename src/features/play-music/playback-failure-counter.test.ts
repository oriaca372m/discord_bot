import { describe, expect, test } from 'vitest'

import { PlaybackFailureCounter } from '#/features/play-music/playback-failure-counter.ts'

describe('PlaybackFailureCounter', () => {
	test('一曲だけのプレイリストで失敗したら、すぐに諦めること', () => {
		const counter = new PlaybackFailureCounter()
		expect(counter.record(false, 1)).toBe(true)
	})

	test('全ての曲が連続で失敗するまでは諦めないこと', () => {
		const counter = new PlaybackFailureCounter()
		expect(counter.record(false, 3)).toBe(false)
		expect(counter.record(false, 3)).toBe(false)
		expect(counter.record(false, 3)).toBe(true)
	})

	test('再生に成功したら数え直すこと', () => {
		const counter = new PlaybackFailureCounter()
		expect(counter.record(false, 2)).toBe(false)
		expect(counter.record(true, 2)).toBe(false)
		expect(counter.record(false, 2)).toBe(false)
		expect(counter.record(false, 2)).toBe(true)
	})

	test('resetしたら数え直すこと', () => {
		const counter = new PlaybackFailureCounter()
		expect(counter.record(false, 2)).toBe(false)
		counter.reset()
		expect(counter.record(false, 2)).toBe(false)
	})
})
