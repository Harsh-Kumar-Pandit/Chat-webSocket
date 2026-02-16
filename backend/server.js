const express = require('express');
const chats = require('./data/data');
require('dotenv').config();
const cors = require('cors')
const connectDB = require("./config/mongodb")
const userRoutes = require('./routes/userRoutes');
const chatRoutes = require('./routes/chatRoutes');
const { notFound, errorHandler } = require('./middleware/middleware');
const app = express();

const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
connectDB();
app.get("/", (req, res) => {
    res.send("API is Running Successfully");
});

// app.get("/api/chats", (req, res) => {
//     res.send(chats);
// });

// app.get("/api/chats/:id", (req, res) => {
//     const singleChat = chats.find((c) => c._id === req.params.id);
//     res.send(singleChat);
// });

app.use("/api/user", userRoutes)
app.use('/api/chats', chatRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
