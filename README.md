
# MERN Boilerplate Template (Client + Server + Redux)

This is a professional MERN (MongoDB, Express, React, Node.js) template built to help you **kickstart full-stack MVP projects quickly** with a pre-configured structure, authentication setup, Redux, and routing.

## 🔧 Tech Stack

- **Frontend**: React, Redux Toolkit, React Router
- **Backend**: Node.js, Express
- **Database**: MongoDB (using Mongoose)
- **Authentication**: JWT (Login system pre-implemented)
- **State Management**: Redux Toolkit

---

## 📁 Project Structure

```bash
mern-template/
├── client/        # React app with Redux + Auth
│   ├── src/
│   │   ├── store/
│   │   ├── App.js
│   │   └── index.js
│   └── public/
│
├── server/        # Express backend
│   ├── models/
│   ├── index.js
│
├── README.md
├── .gitignore
````

---

## 🚀 Getting Started

### 1. Clone the Template

```bash
npx degit AHMADKIBRAHIM/mern-template my-project
cd my-project
```

---

### 2. Install Dependencies

```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

---

### 3. Environment Variables

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

### 4. Run the Project

In two terminals:

```bash
# Terminal 1 - Client
cd client
npm start
```

```bash
# Terminal 2 - Server
cd server
npm run dev
```

---

## ✅ Features

* 🔐 JWT Authentication (Login system ready)
* 🧠 Redux Toolkit store preconfigured
* 🌐 React Router setup
* 📦 Clean and scalable folder structure
* 📁 Ready to extend with new models and routes
* 🌱 Lightweight and fast setup for MVPs and SaaS projects

---

## 📌 Usage as Template

To use it for a new project:

```bash
npx degit AHMADKIBRAHIM/mern-template my-new-app
```





## 🧠 Author

Developed by **Ahmad Ibrahim**
[GitHub Profile](https://github.com/AHMADKIBRAHIM)

---

## 📃 License

This project is licensed under the MIT License.

```

