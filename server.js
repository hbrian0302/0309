const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const sessions = [
    { id: 1, title: 'AI & Machine Learning: Future Trends', speaker: 'Dr. Emily Carter', category: ['AI', 'Python'], duration: '1h', description: 'Exploring the latest breakthroughs in deep learning and generative models.', start: '10:00 AM', end: '11:00 AM' },
    { id: 2, title: 'Cloud Native: Scaling to Millions', speaker: 'John Doe', category: ['Cloud', 'Kubernetes'], duration: '1h', description: 'Best practices for architecting resilient and scalable microservices in the cloud.', start: '11:10 AM', end: '12:10 PM' },
    { id: 3, title: 'Cybersecurity in the Age of AI', speaker: 'Sarah Miller', category: ['Security', 'AI'], duration: '1h', description: 'Protecting your organization from sophisticated AI-driven cyber threats.', start: '12:20 PM', end: '1:20 PM' },
    { id: 'lunch', title: 'Lunch Break', speaker: '-', category: ['Break'], duration: '1h', description: 'Network with fellow attendees and enjoy lunch.', start: '1:20 PM', end: '2:20 PM' },
    { id: 4, title: 'Modern Frontend with Next.js', speaker: 'Michael Brown', category: ['Frontend', 'React'], duration: '1h', description: 'Optimizing performance and SEO with the latest React framework features.', start: '2:20 PM', end: '3:20 PM' },
    { id: 5, title: 'Go: Building High-Performance Backend', speaker: 'Kevin Smith', category: ['Backend', 'Go'], duration: '1h', description: 'Leveraging Go’s concurrency model for ultra-fast backend services.', start: '3:30 PM', end: '4:30 PM' },
    { id: 6, title: 'Web3 & Decentralization: What’s Next?', speaker: 'Alice Wong', category: ['Blockchain', 'Web3'], duration: '1h', description: 'A deep dive into the evolution of decentralized applications and protocols.', start: '4:40 PM', end: '5:40 PM' }
];

app.use(express.static('public'));

app.get('/api/sessions', (req, res) => {
    res.json(sessions);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
