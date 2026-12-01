import '../styling/PauseModal.css'

export function ClearLeaderboardModal({ onConfirm, onCancel }) {
    return (
        <div className="pause-overlay">
            <div
                className="pause-modal clear-leaderboard-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="clear-leaderboard-title"
            >
                <h2 id="clear-leaderboard-title">
                    Clear Leaderboard?
                </h2>

                <p>
                    Are you sure you want to clear the leaderboard?
                    All saved results will be permanently deleted.
                    This action cannot be undone.
                </p>

                <div className="pause-modal-buttons">
                    <button onClick={onCancel}>
                        Cancel
                    </button>

                    <button
                        className="clear-confirm-button"
                        onClick={onConfirm}
                    >
                        Clear Leaderboard
                    </button>
                </div>
            </div>
        </div>
    )
}