/** 一度も音声が流れずに終了した曲が、何曲連続したかを数える */
export class PlaybackFailureCounter {
	#count = 0

	reset(): void {
		this.#count = 0
	}

	/**
	 * 曲の再生が終了したことを記録する
	 * @returns プレイリストの全ての曲が連続で失敗していて、再生を続けても無駄ならtrue
	 */
	record(hasPlayed: boolean, playlistLength: number): boolean {
		if (hasPlayed) {
			this.reset()
			return false
		}

		this.#count += 1
		return playlistLength <= this.#count
	}
}
