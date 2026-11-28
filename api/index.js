let app;
let initError = null;

try {
  app = require('../backend/server');
} catch (error) {
  initError = error;
  console.error('[Root Vercel Serverless Initialization Fatal Error]:', error);
}

module.exports = (req, res) => {
  if (initError) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    return res.end(
      JSON.stringify(
        {
          success: false,
          error: 'Backend Initialization Error',
          message: initError.message,
          stack: initError.stack
        },
        null,
        2
      )
    );
  }
  return app(req, res);
};
