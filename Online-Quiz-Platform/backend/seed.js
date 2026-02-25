const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const q1 = await prisma.quiz.create({
        data: {
            title: "Javascript Fundamentals",
            timeLimit: 120, // 2 minutes
            questions: {
                create: [
                    { text: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: 1 },
                    { text: "Which keyword is used to declare a variable?", options: ["var", "let", "const", "All of the above"], answer: 3 },
                    { text: "What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "None"], answer: 0 }
                ]
            }
        }
    });

    const q2 = await prisma.quiz.create({
        data: {
            title: "React Basics",
            timeLimit: 180, // 3 minutes
            questions: {
                create: [
                    { text: "What hook is used to manage state?", options: ["useEffect", "useState", "useContext", "useReducer"], answer: 1 },
                    { text: "Can React be used for mobile app development?", options: ["Yes, with React Native", "No", "Only for iOS", "Only for Android"], answer: 0 }
                ]
            }
        }
    });

    console.log("Database seeded:", { q1, q2 });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
