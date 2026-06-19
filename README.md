# Ezolve World

A virtual open-world economy platform where users explore, collect treasures, trade items, and build their own lobby.

## Tech Stack

- **Frontend**: Next.js (React), Tailwind CSS, Framer Motion, Lucide React
- **Backend**: Node.js, Express, MongoDB, JWT
- **Database**: MongoDB

## Core Features

1.  **Authentication**: Secure registration and login using JWT.
2.  **Coin System**: Earn, spend, and transfer coins.
3.  **Lobby System**: Personal visual space that expands as you progress.
4.  **Marketplace**: Buy unique items with different rarities.
5.  **Inventory System**: Manage and equip your owned items.
6.  **Explore System**: Travel through regions (Desert, Forest, City) to find treasures.
7.  **Auction System**: List items for bidding with a 5% platform commission.
8.  **Leaderboard**: Compete with others for the top spot in coins and levels.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB

### Installation

1.  Clone the repository.
2.  Install Backend dependencies:
    ```bash
    cd backend
    npm install
    ```
3.  Install Frontend dependencies:
    ```bash
    cd frontend
    npm install
    ```

### Configuration

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ezolve-world
JWT_SECRET=your_jwt_secret
```

### Running the Application

1.  Start the Backend:
    ```bash
    cd backend
    npm start
    ```
2.  Start the Frontend:
    ```bash
    cd frontend
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `backend/`: Express server, MongoDB models, and API routes.
- `frontend/`: Next.js application with Tailwind CSS.
