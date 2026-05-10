# EduConnect 🎓

> A pan-India collaboration portal where students build together, learn from each other, and get rewarded for it.

---

## What is EduConnect?

EduConnect is an open platform for Indian college students to **share projects, ask questions anonymously during lectures, and earn Knowledge Credits** for every contribution they make.

Whether you're looking for collaborators on your next hackathon idea, want to clear a doubt without raising your hand in class, or just want to see what students across the country are building — EduConnect is built for you.

---

## Features

- **🛠 Project Marketplace** — Post your project, find contributors, and upvote the work you find inspiring. Every upvote earns the author points.
- **🙋 Anonymous Lecture Q&A** — Ask anything during or after a lecture without revealing your identity. Staff can mark the best answers as Verified.
- **🏆 Gamified Leaderboard** — Earn Knowledge Credits for answering questions, getting upvotes, and receiving Verified marks. Compete with the top students across India.

---

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | React 18 + Tailwind CSS     |
| Backend    | Node.js + Express           |
| Database   | MongoDB + Mongoose          |
| Auth       | JWT                         |
| Deployment | Docker + Docker Compose     |

---

## Getting Started

### Prerequisites
- Node.js v20+
- MongoDB (local or Atlas)
- Docker (optional, for containerised setup)

### Local Development

```bash
# Clone the repo
git clone https://github.com/your-username/educonnect.git
cd educonnect

# Set up environment variables
cp .env.example .env
# Fill in your values in .env

# Install dependencies
cd server && npm install
cd ../client && npm install

# Run both servers
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

### Docker Setup (recommended)

```bash
docker-compose up --build
```

App runs at `http://localhost:80`, API at `http://localhost:5000`.

---

## Knowledge Credits System

| Action                        | Credits |
|-------------------------------|---------|
| Your project/question upvoted | +5      |
| You answer a question         | +20     |
| Your answer gets Verified     | +50     |

---

## Contributing

Students are welcome to contribute! Open an issue, suggest a feature, or submit a pull request. See [CLAUDE.md](./CLAUDE.md) for the full style guide and project conventions.

---

## License

MIT © EduConnect Contributors
