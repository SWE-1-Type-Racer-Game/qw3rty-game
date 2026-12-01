import { useEffect, useState } from 'react'

export function useTimer() {
    const [elapsedSeconds, setElapsedSeconds] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

	useEffect(() => {
		if (!isRunning) return

		let previousTime = performance.now()

		const intervalId = setInterval(() => {
			const currentTime = performance.now()
			const difference = (currentTime - previousTime) / 1000

			previousTime = currentTime

			setElapsedSeconds((prev) => prev + difference)
		}, 10)

		return () => clearInterval(intervalId)
	}, [isRunning])

	const startTimer = () => setIsRunning(true)
	const endTimer = () => setIsRunning(false)
	const pauseTimer = () => setIsRunning(false)
	const resumeTimer = () => setIsRunning(true)

	const resetTimer = () => {
		setElapsedSeconds(0)
	 	setIsRunning(false)
	}

	return {
		elapsedSeconds,
		isRunning,
		startTimer,
		endTimer,
		pauseTimer,
		resumeTimer,
		resetTimer,
	}
}