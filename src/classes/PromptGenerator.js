export class PromptGenerator{

    prompts = [
    // Addition prompts
    {id: 1, text: "Alice has {num1} chocolates. She is given {num2} more. How many chocolates does Alice have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 2, text: "Tom has {num1} marbles. He finds {num2} more marbles. How many marbles does Tom have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 3, text: "Lisa has {num1} books. She buys {num2} more books. How many books does Lisa have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 4, text: "Grace has {num1} crayons. She gets {num2} more crayons. How many crayons does Grace have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 5, text: "Sam has {num1} pencils. He finds {num2} more pencils. How many pencils does Sam have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 6, text: "Emma has {num1} stickers. She receives {num2} more stickers. How many stickers does Emma have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 7, text: "John has {num1} candies. He buys {num2} more candies. How many candies does John have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 8, text: "Mia has {num1} balloons. She gets {num2} more balloons. How many balloons does Mia have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 9, text: "Liam has {num1} coins. He finds {num2} more coins. How many coins does Liam have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},
    {id: 10, text: "Olivia has {num1} flowers. She receives {num2} more flowers. How many flowers does Olivia have now?", correctAnswer: "{num3}", category: "Addition", isCompleted: false},

    // Subtraction prompts
    {id: 11, text: "Joe has {num1} apples. Joe eats {num2} apples. How many apples does Joe have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 12, text: "Anna has {num1} stickers. She gives away {num2} stickers. How many stickers does Anna have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 13, text: "David has {num1} pens. He loses {num2} pens. How many pens does David have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 14, text: "Sophie has {num1} candies. She eats {num2} candies. How many candies does Sophie have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 15, text: "Ethan has {num1} marbles. He gives {num2} marbles to his friend. How many marbles does Ethan have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 16, text: "Chloe has {num1} books. She donates {num2} books to the library. How many books does Chloe have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 17, text: "Ryan has {num1} stickers. He gives {num2} stickers to his sister. How many stickers does Ryan have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 18, text: "Lily has {num1} coins. She spends {num2} coins on a toy. How many coins does Lily have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 19, text: "Jack has {num1} balloons. He gives {num2} balloons to his friend. How many balloons does Jack have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},
    {id: 20, text: "Ava has {num1} candies. She eats {num2} candies. How many candies does Ava have left?", correctAnswer: "{num3}", category: "Subtraction", isCompleted: false},

    // Multiplication prompts
    {id: 21, text: "Sarah has {num1} friends. They each have {num2} pieces of candy. How many pieces of candy do her friends have total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 22, text: "Tom has {num1} boxes. Each box contains {num2} toys. How many toys does Tom have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 23, text: "Emily has {num1} bags. Each bag contains {num2} apples. How many apples does Emily have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 24, text: "David has {num1} friends. Each friend has {num2} pencils. How many pencils do his friends have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 25, text: "Olivia has {num1} boxes. Each box contains {num2} toys. How many toys does Olivia have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 26, text: "Liam sets up {num1} rows with {num2} chairs in each row. How many chairs are there in all?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},    {id: 27, text: "Sophia has {num1} friends. Each friend has {num2} stickers. How many stickers do her friends have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 28, text: "Ethan has {num1} boxes. Each box contains {num2} toys. How many toys does Ethan have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 29, text: "Ava has {num1} pencils. Each pencil costs {num2} dollars. How much money does Ava spend on pencils?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},
    {id: 30, text: "Mia has {num1} friends. Each friend has {num2} candies. How many candies do her friends have in total?", correctAnswer: "{num3}", category: "Multiplication", isCompleted: false},

    // Division prompts
    {id: 31, text: "Mike has {num1} extra toys. He wants to split them evenly among {num2} friends. How many toys does Mike give to each friend?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 32, text: "Anna has {num1} candies. She wants to share them equally among {num2} friends. How many candies does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 33, text: "Tom has {num1} pencils. He wants to divide them equally among {num2} friends. How many pencils does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 34, text: "Sarah has {num1} stickers. She wants to split them equally among {num2} friends. How many stickers does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 35, text: "David has {num1} marbles. He wants to split them evenly among {num2} friends. How many marbles does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 36, text: "Emily has {num1} chocolates. She wants to share them equally among {num2} friends. How many chocolates does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 37, text: "Liam has {num1} coins. He wants to divide them equally among {num2} friends. How many coins does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 38, text: "Olivia has {num1} balloons. She wants to share them equally among {num2} friends. How many balloons does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 39, text: "Ethan has {num1} books. He wants to split them evenly among {num2} friends. How many books does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},
    {id: 40, text: "Sophia has {num1} candies. She wants to share them equally among {num2} friends. How many candies does each friend get?", correctAnswer: "{num3}", category: "Division", isCompleted: false},

    // Fractions prompts
    {id: 41, text: "Bob has {num1}/{den} of a pie. He gives {num2}/{den} of the whole pie to his friend. How much of the pie does Bob have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
    {id: 42, text: "Alice has a whole cake. She eats {num2}/{den} of it. How much of the cake does Alice have left?", correctAnswer: "{num3}/{den}", category: "Fractions", operation: "subtractFromWhole", isCompleted: false},
    {id: 43, text: "Tom has {num1}/{den} of a pizza. He gives {num2}/{den} of the whole pizza to his brother. How much of the pizza does Tom have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
    {id: 44, text: "Emma has {num1}/{den} of a chocolate bar. She eats {num2}/{den} of the whole bar. How much of the bar does Emma have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
    {id: 45, text: "Liam has {num1}/{den} of a pie. His friend gives him another {num2}/{den} of the same pie. How much of the pie does Liam have now?", correctAnswer: "{num3}/{den}", category: "Fractions", operation: "add", isCompleted: false},
    {id: 46, text: "Sophia has {num1}/{den} of a cake. She eats {num2}/{den} of the whole cake. How much of the cake does Sophia have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
    {id: 47, text: "Ethan has {num1}/{den} of a pizza. He gives {num2}/{den} of the whole pizza to his sister. How much of the pizza does Ethan have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
    {id: 48, text: "Olivia has {num1}/{den} of a chocolate bar. She eats {num2}/{den} of the whole bar. How much of the bar does Olivia have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
    {id: 49, text: "Mia has {num1}/{den} of a pie. She gets another {num2}/{den} of the same pie from her friend. How much of the pie does Mia have now?", correctAnswer: "{num3}/{den}", category: "Fractions", operation: "add", isCompleted: false},
    {id: 50, text: "Jack has {num1}/{den} of a cake. He eats {num2}/{den} of the whole cake. How much of the cake does Jack have left?", correctAnswer: "{num3}/{den}", category: "Fractions", isCompleted: false},
]

    randomInt(min, max) {
        return min + Math.floor(Math.random() * (max - min + 1))
    }

    fillPrompt(template) {
        const values = this.generateValues(template)

        const fill = (text) =>
            text.replace(/\{(\w+)\}/g, (_, key) => String(values[key]))

        return {
            ...template,
            text: fill(template.text),
            correctAnswer: fill(template.correctAnswer),
        }
    }

    generateValues({ category, operation }) {
        switch (category) {
            case "Addition": {
                const num1 = this.randomInt(100, 999)
                const num2 = this.randomInt(25, 999)
                return { num1, num2, num3: num1 + num2 }
            }

            case "Subtraction": {
                const num2 = this.randomInt(25, 499)
                const num3 = this.randomInt(25, 499)
                return { num1: num2 + num3, num2, num3 }
            }

            case "Multiplication": {
                const num1 = this.randomInt(2, 9)
                const num2 = this.randomInt(12, 49)
                return { num1, num2, num3: num1 * num2 }
            }

            case "Division": {
                const num2 = this.randomInt(2, 9)
                const num3 = this.randomInt(12, 49)
                return { num1: num2 * num3, num2, num3 }
            }

            case "Fractions": {
                const den = this.randomInt(3, 12)

                if (operation === "add") {
                    const num1 = this.randomInt(1, den - 2)
                    const num2 = this.randomInt(1, den - num1 - 1)
                    return { num1, num2, num3: num1 + num2, den }
                }

                const num1 = operation === "subtractFromWhole"
                    ? den
                    : this.randomInt(2, den - 1)
                const num2 = this.randomInt(1, num1 - 1)
                return { num1, num2, num3: num1 - num2, den }
            }

            default:
                throw new Error(`Unknown prompt category: ${category}`)
        }
    }

    getRandomPrompts() {
        const pool = [...this.prompts]
        const prompts = []
        const count = Math.min(10, pool.length)

        for (let i = 0; i < count; i++) {
            const index = this.randomInt(0, pool.length - 1)
            const [template] = pool.splice(index, 1)
            prompts.push(this.fillPrompt(template))
        }

        return prompts
    }

}