import { useEffect, useRef, useState } from 'react'
import '../styling/AnswerBox.css'

export function AnswerBox({ isComplete, userAnswer, answer, onChange, onCorrect, onClear }) {
    function fractionsAreEquivalent(input, expected) {
        const fraction = /^(\d+)\s*\/\s*(\d+)$/
        const entered = input.trim().match(fraction)
        const answer = expected.trim().match(fraction)

        if (!entered || !answer) return false

        const numerator = BigInt(entered[1])
        const denominator = BigInt(entered[2])
        const expectedNumerator = BigInt(answer[1])
        const expectedDenominator = BigInt(answer[2])

        return denominator > 0n &&
            expectedDenominator > 0n &&
            numerator * expectedDenominator === expectedNumerator * denominator
    }

    const textareaRef = useRef(null);
    const isCorrect = answer.includes("/") ? fractionsAreEquivalent(userAnswer, answer) : userAnswer.trim().toLowerCase() === answer.trim().toLowerCase()
    // result of the last Enter press only: 'correct' | 'incorrect' | null
    const [result, setResult] = useState(null);


    // move the cursor into the answer box once the prompt has been fully typed
    useEffect(() => {
        if (isComplete) textareaRef.current?.focus();
    }, [isComplete]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (isCorrect) {
                setResult('correct');
                onCorrect?.();
            } else {
                setResult('incorrect');
                onClear?.();
            }
        }
    };

    return (
        <div className="answer-box">
            {isComplete && (
                <>
                    <textarea
                        ref={textareaRef}
                        onChange={onChange}
                        onKeyDown={handleKeyDown}
                        value={userAnswer}
                        disabled={result === 'correct'}
                        maxLength={10}
                        placeholder="Now solve the word problem!"
                        rows={1}
                    />
                    {result === 'correct' && (
                        <p className="correct-answer">Correct! The answer is: {answer}</p>
                    )}
                    {result === 'incorrect' && (
                        <p className="incorrect-answer">Incorrect! Please try again.</p>
                    )}
                </>
            )}
        </div>
    );
}