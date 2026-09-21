require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Make io available to controllers later via req.app.get('io')
app.set('io', io);

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const userRouter = require('./routes/userRoute');
const doctorRouter = require('./routes/doctorRoute');
const appointmentRouter = require('./routes/appointmentRoute');

app.use('/api/user', userRouter);
app.use('/api/doctor', doctorRouter);
app.use('/api/appointment', appointmentRouter);

app.get('/', (req, res) => {
  res.send('CarePoint API is running...');
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('join', (roomId) => {
    if (roomId) socket.join(String(roomId));
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`CarePoint server running on port ${PORT}`);
});
