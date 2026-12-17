import Redis from 'ioredis'
import config from '../../gateway/config/config.js'
const redis = new Redis(config.REDIS_URL || 'redis://localhost:6379');

redis.on ('connect', ()=>{
    console.log("Redis Connected");
})

export default redis