export class PromptGenerator{

    prompts = [
    // Addition prompts
    {id: 1, text: "Alice has 10 chocolates. She is given 5 more. How many chocolates does Alice have now?", correctAnswer: "15", category: "Addition", isCompleted: false},
    {id: 2, text: "Tom has 15 marbles. He finds 5 more marbles. How many marbles does Tom have now?", correctAnswer: "20", category: "Addition", isCompleted: false},
    {id: 3, text: "Lisa has 7 books. She buys 3 more books. How many books does Lisa have now?", correctAnswer: "10", category: "Addition", isCompleted: false},
    {id: 4, text: "Grace has 16 crayons. She gets 4 more crayons. How many crayons does Grace have now?", correctAnswer: "20", category: "Addition", isCompleted: false},
    {id: 5, text: "Sam has 8 pencils. He finds 2 more pencils. How many pencils does Sam have now?", correctAnswer: "10", category: "Addition", isCompleted: false},
    {id: 6, text: "Emma has 12 stickers. She receives 3 more stickers. How many stickers does Emma have now?", correctAnswer: "15", category: "Addition", isCompleted: false},
    {id: 7, text: "John has 20 candies. He buys 10 more candies. How many candies does John have now?", correctAnswer: "30", category: "Addition", isCompleted: false},
    {id: 8, text: "Mia has 5 balloons. She gets 7 more balloons. How many balloons does Mia have now?", correctAnswer: "12", category: "Addition", isCompleted: false},
    {id: 9, text: "Liam has 18 coins. He finds 6 more coins. How many coins does Liam have now?", correctAnswer: "24", category: "Addition", isCompleted: false},
    {id: 10, text: "Olivia has 9 flowers. She receives 4 more flowers. How many flowers does Olivia have now?", correctAnswer: "13", category: "Addition", isCompleted: false},

    // Subtraction prompts
    {id: 11, text: "Joe has 5 apples. Joe eats 2 apples. How many apples does Joe have left?", correctAnswer: "3", category: "Subtraction", isCompleted: false},
    {id: 12, text: "Anna has 14 stickers. She gives away 6 stickers. How many stickers does Anna have left?", correctAnswer: "8", category: "Subtraction", isCompleted: false},
    {id: 13, text: "David has 11 pens. He loses 4 pens. How many pens does David have left?", correctAnswer: "7", category: "Subtraction", isCompleted: false},
    {id: 14, text: "Sophie has 20 candies. She eats 5 candies. How many candies does Sophie have left?", correctAnswer: "15", category: "Subtraction", isCompleted: false},
    {id: 15, text: "Ethan has 30 marbles. He gives 10 marbles to his friend. How many marbles does Ethan have left?", correctAnswer: "20", category: "Subtraction", isCompleted: false},
    {id: 16, text: "Chloe has 18 books. She donates 7 books to the library. How many books does Chloe have left?", correctAnswer: "11", category: "Subtraction", isCompleted: false},
    {id: 17, text: "Ryan has 25 stickers. He gives 8 stickers to his sister. How many stickers does Ryan have left?", correctAnswer: "17", category: "Subtraction", isCompleted: false},
    {id: 18, text: "Lily has 40 coins. She spends 15 coins on a toy. How many coins does Lily have left?", correctAnswer: "25", category: "Subtraction", isCompleted: false},
    {id: 19, text: "Jack has 12 balloons. He gives 5 balloons to his friend. How many balloons does Jack have left?", correctAnswer: "7", category: "Subtraction", isCompleted: false},
    {id: 20, text: "Ava has 50 candies. She eats 20 candies. How many candies does Ava have left?", correctAnswer: "30", category: "Subtraction", isCompleted: false},

    // Multiplication prompts
    {id: 21, text: "Sarah has 3 friends. They each have 4 pieces of candy. How many pieces of candy do her friends have total?", correctAnswer: "12", category: "Multiplication", isCompleted: false},
    {id: 22, text: "Tom has 3 boxes. Each box contains 5 toys. How many toys does Tom have in total?", correctAnswer: "15", category: "Multiplication", isCompleted: false},
    {id: 23, text: "Emily has 4 bags. Each bag contains 6 apples. How many apples does Emily have in total?", correctAnswer: "24", category: "Multiplication", isCompleted: false},
    {id: 24, text: "David has 5 friends. Each friend has 3 pencils. How many pencils do his friends have in total?", correctAnswer: "15", category: "Multiplication", isCompleted: false},
    {id: 25, text: "Olivia has 6 boxes. Each box contains 2 toys. How many toys does Olivia have in total?", correctAnswer: "12", category: "Multiplication", isCompleted: false},
    {id: 26, text: "Liam has 7 chairs. Each chair has 4 legs. How many legs do all the chairs have in total?", correctAnswer: "28", category: "Multiplication", isCompleted: false},
    {id: 27, text: "Sophia has 8 friends. Each friend has 5 stickers. How many stickers do her friends have in total?", correctAnswer: "40", category: "Multiplication", isCompleted: false},
    {id: 28, text: "Ethan has 9 boxes. Each box contains 3 toys. How many toys does Ethan have in total?", correctAnswer: "27", category: "Multiplication", isCompleted: false},
    {id: 29, text: "Ava has 10 pencils. Each pencil costs 2 dollars. How much money does Ava spend on pencils?", correctAnswer: "20", category: "Multiplication", isCompleted: false},
    {id: 30, text: "Mia has 11 friends. Each friend has 6 candies. How many candies do her friends have in total?", correctAnswer: "66", category: "Multiplication", isCompleted: false},

    // Division prompts
    {id: 31, text: "Mike has 9 extra toys. He wants to split them evenly among 3 friends. How many toys does Mike give to each friend?", correctAnswer: "3", category: "Division", isCompleted: false},
    {id: 32, text: "Anna has 12 candies. She wants to share them equally among 3 friends. How many candies does each friend get?", correctAnswer: "4", category: "Division", isCompleted: false},
    {id: 33, text: "Tom has 15 pencils. He wants to divide them equally among 5 friends. How many pencils does each friend get?", correctAnswer: "3", category: "Division", isCompleted: false},
    {id: 34, text: "Sarah has 20 stickers. She wants to split them equally among 4 friends. How many stickers does each friend get?", correctAnswer: "5", category: "Division", isCompleted: false},
    {id: 35, text: "David has 18 marbles. He wants to split them evenly among 6 friends. How many marbles does each friend get?", correctAnswer: "3", category: "Division", isCompleted: false},
    {id: 36, text: "Emily has 24 chocolates. She wants to share them equally among 8 friends. How many chocolates does each friend get?", correctAnswer: "3", category: "Division", isCompleted: false},
    {id: 37, text: "Liam has 30 coins. He wants to divide them equally among 10 friends. How many coins does each friend get?", correctAnswer: "3", category: "Division", isCompleted: false},
    {id: 38, text: "Olivia has 36 balloons. She wants to share them equally among 12 friends. How many balloons does each friend get?", correctAnswer: "3", category: "Division", isCompleted: false},
    {id: 39, text: "Ethan has 40 books. He wants to split them evenly among 8 friends. How many books does each friend get?", correctAnswer: "5", category: "Division", isCompleted: false},
    {id: 40, text: "Sophia has 50 candies. She wants to share them equally among 10 friends. How many candies does each friend get?", correctAnswer: "5", category: "Division", isCompleted: false},

    // Fractions prompts
    {id: 41, text: "Bob has 2/3 of a pie. He gives 1/3 to his friend. How much of a pie does Bob have left?", correctAnswer: "1/3", category: "Fractions", isCompleted: false},
    {id: 42, text: "Alice has 1 whole cake. She eats 1/4 of the cake. How much of the cake does Alice have left?", correctAnswer: "3/4", category: "Fractions", isCompleted: false},
    {id: 43, text: "Tom has 3/5 of a pizza. He gives 1/5 to his brother. How much of the pizza does Tom have left?", correctAnswer: "2/5", category: "Fractions", isCompleted: false},
    {id: 44, text: "Emma has 5/7 of a chocolate bar. She eats 3/7 of the chocolate bar. How much of the chocolate bar does Emma have left?", correctAnswer: "2/7", category: "Fractions", isCompleted: false},
    {id: 45, text: "Liam has 1/3 of a pie. He gets an additional 1/3 of a pie from his friend. How much of the pie does Liam have now?", correctAnswer: "2/3", category: "Fractions", isCompleted: false},
    {id: 46, text: "Sophia has 2/5 of a cake. She eats 1/5 of the cake. How much of the cake does Sophia have left?", correctAnswer: "1/5", category: "Fractions", isCompleted: false},
    {id: 47, text: "Ethan has 3/4 of a pizza. He gives 2/4 to his sister. How much of the pizza does Ethan have left?", correctAnswer: "1/4", category: "Fractions", isCompleted: false},
    {id: 48, text: "Olivia has 2/4 of a chocolate bar. She eats 1/4 of the chocolate bar. How much of the chocolate bar does Olivia have left?", correctAnswer: "1/4", category: "Fractions", isCompleted: false},
    {id: 49, text: "Mia has 2/4 of a pie. She gets an additional 1/4 from her friend. How much of the pie does Mia have now?", correctAnswer: "3/4", category: "Fractions", isCompleted: false},
    {id: 50, text: "Jack has 4/9 of a cake. He eats 2/9 of the cake. How much of the cake does Jack have left?", correctAnswer: "2/9", category: "Fractions", isCompleted: false}
]

    getRandomPrompts(){ 
        const pool = [...this.prompts]
        const random = []
        for (let i = 49; i > 39; i--) {
            random.push(pool.splice(Math.floor(Math.random() * (i + 1)), 1)[0]);
        }
        return random
    }

}