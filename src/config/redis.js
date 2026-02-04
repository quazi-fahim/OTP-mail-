


const { createClient } = require("redis");




const client = createClient({
    username: 'default',
    password: process.env.redisPassword,
    socket: {
        host: process.env.redisURL,
        port: 19180
    }
});

client.on('error', err => console.log('Redis Client Error', err));

 (async () => {
  await client.connect();
  console.log("Redis Connected");
})();
module.exports = client;




