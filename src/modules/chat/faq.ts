
export interface FaqEntry {
    id: string;
    question: string;
    answer: string;
    keywords: string[];
}

export const FAQ_ENTRIES: FaqEntry[] = [
    {
        id: "eligibility",
        question: "Who can donate blood?",
        answer:
            "Blood donation eligibility depends on a person's age, weight, general health, medical history, medications, and local blood donation rules. A donation center's trained staff must complete the screening and decide whether someone can donate. Meeting general criteria does not guarantee acceptance.",
        keywords: [
            "eligible",
            "eligibility",
            "who can donate",
            "can i donate",
            "age",
            "weight",
            "health condition",
            "medical condition",
            "medication",
            "medicine",
        ],
    },
    {
        id: "preparation",
        question: "How should I prepare before donating blood?",
        answer:
            "Before donating, get enough sleep, eat a proper meal, drink enough water, and follow the instructions provided by your donation center. Do not arrive feeling unwell or dehydrated. Bring any identification or documents requested by the center.",
        keywords: [
            "prepare",
            "preparation",
            "before donating",
            "before donation",
            "eat",
            "food",
            "meal",
            "drink water",
            "hydration",
            "sleep",
        ],
    },
    {
        id: "process",
        question: "What happens during blood donation?",
        answer:
            "A typical donation visit includes registration, a health questionnaire, a brief health screening, and the blood collection. Trained staff use sterile, single-use collection equipment. You should tell the staff if you feel uncomfortable or unwell at any point.",
        keywords: [
            "process",
            "procedure",
            "during donation",
            "what happens",
            "how donation works",
            "blood collection",
            "pain",
            "needle",
        ],
    },
    {
        id: "aftercare",
        question: "What should I do after donating blood?",
        answer:
            "After donating, take the recovery time recommended by the staff, have the provided refreshments, and drink fluids. Avoid strenuous exercise or heavy lifting for the rest of the day. If you feel dizzy, sit or lie down and tell the donation staff. Seek medical help if symptoms are severe or do not improve.",
        keywords: [
            "aftercare",
            "after donation",
            "after donating",
            "recovery",
            "dizzy",
            "dizziness",
            "exercise",
            "heavy lifting",
            "weakness",
        ],
    },
    {
        id: "frequency",
        question: "How often can I donate blood?",
        answer:
            "The safe interval between donations depends on the type of donation and the rules of the blood collection service. Follow the interval provided by your local donation center rather than relying on a general estimate.",
        keywords: [
            "how often",
            "frequency",
            "next donation",
            "donate again",
            "donation interval",
            "when can i donate again",
        ],
    },
];

const normalize = (value: string) =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

export const findMatchingFaqs = (
    message: string,
    limit = 3
): FaqEntry[] => {
    const normalizedMessage = normalize(message);

    return FAQ_ENTRIES.map((faq) => {
        const score = faq.keywords.reduce((total, keyword) => {
            return normalizedMessage.includes(normalize(keyword))
                ? total + 1
                : total;
        }, 0);

        return { faq, score };
    })
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((item) => item.faq);
};
