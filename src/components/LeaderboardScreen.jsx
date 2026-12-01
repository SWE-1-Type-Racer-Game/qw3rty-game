import '../styling/LeaderboardScreen.css'
import { useState } from 'react'
import { ClearLeaderboardModal } from './ClearLeaderboardModal.jsx'

function formatTime(time) {
    const totalHundredths = Math.round(time * 100)
    const minutes = Math.floor(totalHundredths / 6000)
    const seconds = ((totalHundredths % 6000) / 100).toFixed(2)

    return `${minutes}:${seconds.padStart(5, '0')}`
}
function LeaderboardScreen({ bestTimes, onClear }) {
    const [showClearModal, setShowClearModal] = useState(false)

    // Clear the leaderboard and close the popup
    const handleClear = () => {
        onClear()
        setShowClearModal(false)
    }

    return (
        <div className="leaderboard-screen">
            <h1>Leaderboard</h1>
            <h2>Your Top 5 Highest Scores!</h2>

            {/* display the top five leaderboard scores */}
            <table className="leaderboard-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Date</th>
                        <th>Score</th>
                        <th>Time Elapsed</th>
                    </tr>
                </thead>

                <tbody>
                    {/* display each score and its race information */}
                    {bestTimes.map((entry, index) => (
                        <tr key={index}>
                            <td><b>{index + 1}</b></td>
                            <td>{entry.date}</td>
                            <td>{entry.score}</td>
                            <td>{formatTime(entry.time)}</td>
                        </tr>
                    ))}

                    {bestTimes.length === 0 && (
                        <tr>
                            <td colSpan={4}>No recorded scores yet!</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <button
                className="clear-leaderboard-button"
                onClick={() => setShowClearModal(true)}
                disabled={bestTimes.length === 0}
            >
                Clear Leaderboard
            </button>

            {/* Display the confirmation popup */}
            {showClearModal && (
                <ClearLeaderboardModal
                    onConfirm={handleClear}
                    onCancel={() => setShowClearModal(false)}
                />
            )}
                </div>
    )
}

export default LeaderboardScreen
