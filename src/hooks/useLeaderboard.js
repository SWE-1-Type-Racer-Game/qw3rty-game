import { useState, useEffect } from 'react'

function useLeaderboard() {
    // Store leaderboard entries in React state
    // Load saved leaderboard entries from local storage
    const [bestTimes, setBestTimes] = useState(() => { const savedTimes = localStorage.getItem('qw3rtyLeaderboard')
        return savedTimes ? JSON.parse(savedTimes) : []
    })

    // save leaderboard entries whenever they change
    useEffect(() => {
        localStorage.setItem('qw3rtyLeaderboard', JSON.stringify(bestTimes))
    }, [bestTimes])

    // Add a completed race, its score and date
    const addResult = (time, score) => {
        const newEntry = {
            time: time,
            score: score,
            date: new Date().toLocaleDateString()
        }

        setBestTimes((prevBestTimes) => {
            const updatedTimes = [...prevBestTimes, newEntry]

            // Sort by fastest completion score, then time as tiebreaker
            updatedTimes.sort((a, b) => b.score - a.score || a.time - b.time)

            // Keep only the top five
            return updatedTimes.slice(0, 5)
        })
    }

    // Clear leaderboard entries
    const clearLeaderboard = () => {
        setBestTimes([])
    }

    // Return the data and functions
    return { bestTimes, addResult, clearLeaderboard }
}

export default useLeaderboard