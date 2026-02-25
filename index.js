const mineflayer = require('mineflayer');
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// --- WEB SERVER FOR UPTIMEROBOT ---
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.listen(port, () => {
  console.log(`Web server running on port ${port}`);
});

// --- MINEFLAYER BOT CONFIG ---
const botArgs = {
  host: 'AnamIsHere.aternos.me',
  port: 38582,
  username: '24_7',
  version: '1.20.1'
};

let bot;

function createBot() {
  bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log('Bot spawned in the server!');
    
    // Start the random movement loop
    setInterval(() => {
      const actions = ['forward', 'back', 'left', 'right'];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      
      // Move in a random direction
      bot.setControlState(randomAction, true);
      
      // Randomly jump
      if (Math.random() > 0.5) bot.setControlState('jump', true);

      setTimeout(() => {
        bot.clearControlStates();
      }, 1000); // Move/jump for 1 second
      
    }, 3000); // Repeat every 3 seconds
  });

  // Auto-reconnect if kicked
  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 5 seconds...');
    setTimeout(createBot, 5000);
  });

  bot.on('error', (err) => console.log('Error:', err));
}

createBot();
