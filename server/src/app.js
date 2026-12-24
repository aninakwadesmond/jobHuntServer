require('dotenv').config({ path: '.env' });
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const { connectMongoose } = require('./config/db');
const { userRouter } = require('./routes/user.routes');
const { errorHandler } = require('./error/global.error');
const { ApiError } = require('./utils/error.object');
const { companyRoutes } = require('./routes/company.routes');
const { jobsRoutes } = require('./routes/jobs.routes');
const { applicationRoutes } = require('./routes/application.routes');
const { applicant } = require('./routes/applicant.routes');

const app = express();

const allowedOrigins = ['http://localhost:5000'];

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('origin not allowed ! Access denied !'));
      }
    },

    credentials: true,
    methods: ['POST', 'PUT', 'PATCH', 'GET', 'OPTION'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// routes middleware
app.use('/api/v1/users', userRouter);
app.use('/api/v1/companies', companyRoutes);
app.use('/api/v1/jobs', jobsRoutes);
app.use('/api/v1/applications', applicationRoutes);
app.use('/api/v1/applicants', applicant);

// error handler
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectMongoose();
    console.log('connected to db');

    app.listen(port, () => console.log(`listening to port ${port}`));

    // process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
