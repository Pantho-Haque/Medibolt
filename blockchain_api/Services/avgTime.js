import  {Blockchain} from './blockchain.js'

const blockchain=new Blockchain();
await blockchain.addBlock({data:"New Data"});
 
let prevTime,nextTime,nextBlock,timeDiff,avgTime;

const times=[];

for (let i = 0; i < 1000 ; i++) {
    prevTime=blockchain.chain[blockchain.chain.length-1].timestamp
    await blockchain.addBlock({data:`Block ${i+1}`});
    nextBlock=blockchain.chain[blockchain.chain.length-1]
    nextTime=nextBlock.timestamp
    
    timeDiff=nextTime-prevTime
    times.push(timeDiff);

    avgTime=times.reduce((total,num)=>(total+num))/times.length;

    console.log(`${i} ${nextBlock.data}\t\t Nonce: ${nextBlock.nonce}\t\t Time to mine block: ${timeDiff}ms,\t Difficulty: ${nextBlock.difficulty},\t\t Average time: ${avgTime}ms`)
}


