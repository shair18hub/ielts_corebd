// ============================================
// IELTS CORE - SAMPLE DATA
// Copy this code into browser console to add sample content
// ============================================

// HOW TO USE:
// 1. Open index.html in browser
// 2. Press F12 to open Developer Console
// 3. Copy and paste this entire file into the console
// 4. Press Enter
// 5. Refresh the page
// 6. Sample content will appear in Reading, Listening, Writing, and Speaking pages

console.log('Loading sample IELTS Core data...');

// ============================================
// SAMPLE READING MATERIALS
// ============================================

const sampleReadingMaterials = [
    {
        id: 1700000001,
        title: "The Impact of Climate Change on Global Agriculture",
        passage: `Climate change poses one of the greatest challenges to global agriculture in the 21st century. Rising temperatures, changing precipitation patterns, and extreme weather events are fundamentally altering the conditions under which crops are grown worldwide.

Studies have shown that average global temperatures have increased by approximately 1.1 degrees Celsius since pre-industrial times, with projections suggesting further increases of 2-4 degrees by the end of the century if current trends continue. This warming has direct implications for crop yields, particularly in regions already experiencing heat stress.

The changing climate affects agriculture in multiple ways. Firstly, higher temperatures can reduce crop yields by accelerating plant development, shortening the growing season, and reducing the time available for grain filling. Secondly, altered precipitation patterns lead to either droughts or flooding, both of which can devastate crops. Thirdly, the changing climate is enabling pests and diseases to expand their ranges, threatening crops in previously unaffected regions.

However, agriculture is not merely a victim of climate change; it is also a significant contributor. Agricultural activities account for approximately 24% of global greenhouse gas emissions, primarily through livestock production, rice cultivation, and the use of synthetic fertilizers.

Adaptation strategies are crucial for ensuring food security in the face of climate change. These include developing drought-resistant crop varieties, implementing more efficient irrigation systems, adopting conservation tillage practices, and diversifying crop production. Additionally, mitigation efforts within agriculture, such as reducing emissions from livestock and improving soil carbon storage, can help address the root causes of climate change.`,
        questions: [
            "What is the projected temperature increase by the end of the century?",
            "What percentage of global greenhouse gas emissions comes from agriculture?",
            "Name two ways in which higher temperatures affect crop yields.",
            "What are three adaptation strategies mentioned for ensuring food security?"
        ],
        answers: [
            "2-4 degrees Celsius",
            "24%",
            "Accelerating plant development and shortening the growing season (or reducing grain filling time)",
            "Developing drought-resistant varieties, implementing efficient irrigation, adopting conservation tillage, diversifying crop production"
        ],
        pdfName: null,
        pdfData: null,
        date: new Date().toISOString()
    },
    {
        id: 1700000002,
        title: "The History and Evolution of the Internet",
        passage: `The Internet, now an indispensable part of modern life, has a fascinating history that spans more than half a century. What began as a military research project has evolved into a global network connecting billions of people and devices.

The origins of the Internet can be traced back to the 1960s, when the United States Department of Defense developed ARPANET (Advanced Research Projects Agency Network). This network was designed to enable researchers at different locations to share information and computer resources. The first message was sent over ARPANET on October 29, 1969, between computers at UCLA and Stanford Research Institute.

Throughout the 1970s, the fundamental technologies that underpin today's Internet were developed. The most crucial of these was TCP/IP (Transmission Control Protocol/Internet Protocol), created by Vint Cerf and Bob Kahn. This protocol suite became the standard for ARPANET in 1983 and remains the foundation of Internet communication today.

The 1980s saw the birth of domain names, making it easier for users to navigate the growing network. Previously, users had to remember numerical IP addresses, but the Domain Name System (DNS) allowed the use of memorable names instead.

The 1990s marked the true beginning of the Internet as we know it. Tim Berners-Lee invented the World Wide Web in 1989, introducing the concepts of web pages, hyperlinks, and browsers. The first website went online in 1991, and by the mid-1990s, commercial use of the Internet exploded.

The 21st century has witnessed unprecedented growth in Internet usage. Social media platforms emerged, mobile Internet became ubiquitous, and cloud computing transformed how we store and access information. Today, over 5 billion people worldwide use the Internet, representing more than 60% of the global population.`,
        questions: [
            "When was the first message sent over ARPANET?",
            "Who created the TCP/IP protocol?",
            "What did Tim Berners-Lee invent in 1989?",
            "Approximately how many people use the Internet today?"
        ],
        answers: [
            "October 29, 1969",
            "Vint Cerf and Bob Kahn",
            "The World Wide Web",
            "Over 5 billion people"
        ],
        pdfName: null,
        pdfData: null,
        date: new Date().toISOString()
    }
];

// Save to LocalStorage
localStorage.setItem('readingMaterials', JSON.stringify(sampleReadingMaterials));
console.log('✅ Sample reading materials loaded');

// ============================================
// SAMPLE LISTENING MATERIALS
// ============================================

const sampleListeningMaterials = [
    {
        id: 1700000003,
        title: "Part 1 - Conversation about Library Membership",
        questions: [
            "What is the annual membership fee for students?",
            "How many books can members borrow at one time?",
            "What is the loan period for DVDs?",
            "On which day is the library closed?"
        ],
        answers: [
            "£15",
            "6 books",
            "One week",
            "Sunday"
        ],
        audioUrl: null,
        audioName: null,
        audioData: null,
        date: new Date().toISOString()
    },
    {
        id: 1700000004,
        title: "Part 2 - Lecture on Renewable Energy",
        questions: [
            "What percentage of global energy comes from renewable sources?",
            "Name two advantages of solar energy mentioned in the lecture.",
            "What is the main challenge facing wind energy?",
            "Which country is the largest producer of renewable energy?"
        ],
        answers: [
            "Approximately 29%",
            "Clean, sustainable, reduces carbon emissions (any two)",
            "Intermittency/variability of wind",
            "China"
        ],
        audioUrl: null,
        audioName: null,
        audioData: null,
        date: new Date().toISOString()
    }
];

// Save to LocalStorage
localStorage.setItem('listeningMaterials', JSON.stringify(sampleListeningMaterials));
console.log('✅ Sample listening materials loaded');
console.log('ℹ️ Note: No audio files included. Upload your own MP3 files via Admin panel');

// ============================================
// SAMPLE WRITING TASKS
// ============================================

const sampleWritingTasks = [
    {
        id: 1700000005,
        type: "task1",
        question: `The chart below shows the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.

[Note: In an actual test, a chart/graph would be shown here]`,
        sample: `The bar chart illustrates the proportion of households in England and Wales that owned or rented their accommodation from 1918 to 2011.

Overall, there was a significant shift from rented to owned accommodation over the period. In 1918, nearly 80% of households rented their homes, while only about 20% owned them. However, this trend reversed dramatically over the following decades.

The percentage of homeownership increased steadily throughout the 20th century, reaching approximately 50% by 1971. This marked a turning point where ownership and rental proportions were equal. After 1971, the trend toward ownership continued, peaking at around 70% in 2001.

Conversely, the proportion of rented accommodation declined correspondingly. By 2011, only about 35% of households rented, representing a dramatic decrease from the 1918 figure of nearly 80%.

In conclusion, the data reveals a major transformation in housing patterns in England and Wales, with homeownership becoming increasingly dominant over the 93-year period.

(Word count: 157)`,
        date: new Date().toISOString()
    },
    {
        id: 1700000006,
        type: "task2",
        question: `Some people believe that technology has made our lives more complicated, while others think it has made our lives easier.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
        sample: `The impact of technology on modern life is a subject of considerable debate. While some argue that technological advances have complicated our existence, others maintain that technology has simplified daily tasks and improved quality of life. This essay will examine both perspectives before presenting my own view.

Those who believe technology has complicated life point to several valid concerns. Firstly, the constant connectivity enabled by smartphones and email creates an expectation of immediate response, blurring the boundaries between work and personal life. Additionally, the sheer volume of information available online can be overwhelming, making it difficult to distinguish reliable sources from misinformation. Furthermore, the rapid pace of technological change requires continuous learning and adaptation, which can be stressful for many people.

On the other hand, proponents of technology highlight its numerous benefits. Communication across vast distances has become instantaneous and affordable, enabling people to maintain relationships and conduct business globally. Moreover, automation has freed humans from repetitive, dangerous, or physically demanding tasks, allowing focus on more creative and fulfilling work. Medical technology has extended lifespans and improved healthcare outcomes significantly.

In my opinion, while technology does present certain challenges, its benefits far outweigh the drawbacks. The key lies not in technology itself, but in how we choose to use it. By setting boundaries, practicing digital mindfulness, and using technology purposefully rather than passively, we can harness its advantages while minimizing complications.

In conclusion, although technology can complicate certain aspects of life, it fundamentally serves to enhance human capabilities and improve overall quality of life when used thoughtfully.

(Word count: 267)`,
        date: new Date().toISOString()
    },
    {
        id: 1700000007,
        type: "task2",
        question: `Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways to reduce crime.

Discuss both views and give your opinion.

Write at least 250 words.`,
        sample: "",
        date: new Date().toISOString()
    }
];

// Save to LocalStorage
localStorage.setItem('writingTasks', JSON.stringify(sampleWritingTasks));
console.log('✅ Sample writing tasks loaded');

// ============================================
// SAMPLE SPEAKING QUESTIONS
// ============================================

const sampleSpeakingQuestions = {
    "part1": [
        {
            id: 1700000008,
            questions: [
                "Can you tell me your full name?",
                "Where are you from?",
                "Do you work or are you a student?",
                "What do you like to do in your free time?",
                "Do you enjoy reading books?",
                "What kind of books do you prefer?",
                "How often do you read?",
                "Did you enjoy reading when you were a child?"
            ],
            date: new Date().toISOString()
        },
        {
            id: 1700000009,
            questions: [
                "Do you like cooking?",
                "Who usually cooks in your family?",
                "What is your favorite meal?",
                "Do you prefer eating at home or in restaurants?",
                "Have you ever taken a cooking class?",
                "Would you like to learn how to cook new dishes?",
                "What kind of food do you dislike?"
            ],
            date: new Date().toISOString()
        }
    ],
    "part2": [
        {
            id: 1700000010,
            questions: [
                "Describe a person who has influenced you.",
                "You should say:",
                "- Who this person is",
                "- How you know this person",
                "- What qualities this person has",
                "- And explain why this person has influenced you",
                "",
                "You will have to talk about the topic for one to two minutes.",
                "You have one minute to think about what you are going to say.",
                "You can make some notes to help you if you wish."
            ],
            date: new Date().toISOString()
        },
        {
            id: 1700000011,
            questions: [
                "Describe a piece of technology you find useful.",
                "You should say:",
                "- What the technology is",
                "- When you got it",
                "- How often you use it",
                "- And explain why you find it useful",
                "",
                "You will have to talk about the topic for one to two minutes.",
                "You have one minute to think about what you are going to say.",
                "You can make some notes to help you if you wish."
            ],
            date: new Date().toISOString()
        }
    ],
    "part3": [
        {
            id: 1700000012,
            questions: [
                "How has technology changed the way people communicate?",
                "Do you think face-to-face communication is better than online communication?",
                "What role does social media play in modern society?",
                "How might communication change in the future?",
                "What are the advantages and disadvantages of instant messaging?",
                "Do you think people spend too much time on their phones?"
            ],
            date: new Date().toISOString()
        },
        {
            id: 1700000013,
            questions: [
                "How important is education in today's society?",
                "What changes have occurred in education over the past few decades?",
                "Do you think traditional classroom learning is still relevant?",
                "What role should technology play in education?",
                "How can governments improve education systems?",
                "Should university education be free for everyone?"
            ],
            date: new Date().toISOString()
        }
    ]
};

// Save to LocalStorage
localStorage.setItem('speakingQuestions', JSON.stringify(sampleSpeakingQuestions));
console.log('✅ Sample speaking questions loaded');

// ============================================
// COMPLETION MESSAGE
// ============================================

console.log('');
console.log('==============================================');
console.log('✨ SAMPLE DATA LOADED SUCCESSFULLY! ✨');
console.log('==============================================');
console.log('');
console.log('📚 What was added:');
console.log('  • 2 Reading passages with questions');
console.log('  • 2 Listening exercises (no audio files)');
console.log('  • 3 Writing tasks (Task 1 and Task 2)');
console.log('  • Multiple Speaking questions (Parts 1, 2, 3)');
console.log('');
console.log('🎯 Next steps:');
console.log('  1. Refresh the page (F5)');
console.log('  2. Navigate to Reading/Listening/Writing/Speaking pages');
console.log('  3. View the sample content');
console.log('  4. Add your own audio files via Admin panel');
console.log('  5. Replace sample data with your own materials');
console.log('');
console.log('💡 To clear all data:');
console.log('  • Go to Admin page');
console.log('  • Click "Clear All Data" button');
console.log('');
console.log('Created by Shair Islam');
console.log('IELTS Core - Premium IELTS Preparation Platform');
console.log('==============================================');

// ============================================
// ADDITIONAL HELPER FUNCTIONS
// ============================================

// Function to view current data
function viewAllData() {
    console.log('📊 Current LocalStorage Data:');
    console.log('Reading Materials:', localStorage.getItem('readingMaterials'));
    console.log('Listening Materials:', localStorage.getItem('listeningMaterials'));
    console.log('Writing Tasks:', localStorage.getItem('writingTasks'));
    console.log('Speaking Questions:', localStorage.getItem('speakingQuestions'));
    console.log('Writing Drafts:', localStorage.getItem('writingDrafts'));
    console.log('Speaking Recordings:', localStorage.getItem('speakingRecordings'));
}

// Function to clear specific data
function clearReadingData() {
    localStorage.removeItem('readingMaterials');
    console.log('✅ Reading materials cleared');
}

function clearListeningData() {
    localStorage.removeItem('listeningMaterials');
    console.log('✅ Listening materials cleared');
}

function clearWritingData() {
    localStorage.removeItem('writingTasks');
    console.log('✅ Writing tasks cleared');
}

function clearSpeakingData() {
    localStorage.removeItem('speakingQuestions');
    console.log('✅ Speaking questions cleared');
}

// Make functions available globally
window.viewAllData = viewAllData;
window.clearReadingData = clearReadingData;
window.clearListeningData = clearListeningData;
window.clearWritingData = clearWritingData;
window.clearSpeakingData = clearSpeakingData;

console.log('');
console.log('🛠️ Helper functions available:');
console.log('  • viewAllData() - View all stored data');
console.log('  • clearReadingData() - Clear reading materials');
console.log('  • clearListeningData() - Clear listening materials');
console.log('  • clearWritingData() - Clear writing tasks');
console.log('  • clearSpeakingData() - Clear speaking questions');
console.log('');
