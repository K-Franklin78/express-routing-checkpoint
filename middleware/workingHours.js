// Middleware to check if current time is within working hours
const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours(); // 0-23

  // Check if it's Monday to Friday (1-5) and between 9 AM and 5 PM (9-16)
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHours = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHours) {
    // Allow access during working hours
    next();
  } else {
    // Deny access outside working hours
    res.status(403).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Outside Working Hours</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        margin: 0;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    .container {
                        text-align: center;
                        background: rgba(255, 255, 255, 0.1);
                        padding: 40px;
                        border-radius: 15px;
                        backdrop-filter: blur(10px);
                    }
                    h1 { font-size: 2.5em; margin-bottom: 20px; }
                    p { font-size: 1.2em; }
                    .time-info { margin-top: 20px; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>🕐 Outside Working Hours</h1>
                    <p>Sorry, this website is only available during working hours:</p>
                    <div class="time-info">
                        <p>Monday - Friday</p>
                        <p>9:00 AM - 5:00 PM</p>
                    </div>
                    <p style="margin-top: 30px;">Current time: ${now.toLocaleString()}</p>
                </div>
            </body>
            </html>
        `);
  }
};

module.exports = workingHoursMiddleware;
