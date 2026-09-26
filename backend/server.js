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
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

app.set('io', io);

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const userRouter = require('./routes/userRoute');
const doctorRouter = require('./routes/doctorRoute');
const appointmentRouter = require('./routes/appointmentRoute');
const adminRouter = require('./routes/adminRoute');
const prescriptionRouter = require('./routes/prescriptionRoute');
const reviewRouter = require('./routes/reviewRoute');
const aiRouter = require('./routes/aiRoute');
const paymentRouter = require('./routes/paymentRoute');

app.use('/api/user', userRouter);
app.use('/api/doctor', doctorRouter);
app.use('/api/appointment', appointmentRouter);
app.use('/api/admin', adminRouter);
app.use('/api/prescription', prescriptionRouter);
app.use('/api/review', reviewRouter);
app.use('/api/ai', aiRouter);
app.use('/api/payment', paymentRouter);

app.get('/', (req, res) => {
  res.send('CarePoint API is running...');
});

io.on('connection', (socket) => {
  socket.on('join', (roomId) => {
    if (roomId) socket.join(String(roomId));
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`CarePoint server running on port ${PORT}`);
});
