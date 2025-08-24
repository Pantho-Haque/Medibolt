import { VALID_ENTITY_TYPES, VALID_INITIATOR_TYPES, VALID_ACTIONS } from "../constants/validTypes.js";
import CheckIfExist from "../helpers/CheckIfExists.js";
import EnumCheck from "../helpers/EnumCheck.js";
import requestDriver from "../helpers/requestDriver.js";

export async function AddNewBlock(req,res){
    try {
        let blockchain=req.blockchain;
        let data=req.body;

        let list = ['initiator_id', 'initiator_type', 'action', 'action_on'];
        if (!CheckIfExist(list, data, res)) {
            return; // Stop execution if validation fails
        }
        
        if (!EnumCheck(VALID_INITIATOR_TYPES, data.initiator_type, res) ||
            !EnumCheck(VALID_ACTIONS, data.action, res) ||
            !EnumCheck(VALID_ENTITY_TYPES, data.action_on, res)) {
            return; // Stop execution if any enum check fails
        }

        await blockchain.addBlock({data});

        let theLastBlock= blockchain.chain[blockchain.chain.length-1];
        

        let response=await requestDriver({
            base:"database",
            route:`/write/blockchain`,
            method:"POST",
            data:{
                id:theLastBlock.id,
                timestamp:new Date(theLastBlock.timestamp).toISOString(),
                prev_hash:theLastBlock.prev_hash,
                current_hash:theLastBlock.current_hash,
                data:JSON.stringify(theLastBlock.data),
                nonce:theLastBlock.nonce,
                difficulty:theLastBlock.difficulty,
                mining_time:theLastBlock.mining_time
            }
            
        })

        if(!response.success){
            return res.status(500).json({
                status:"error",
                message:"Failed to update blockchain",
                error:response.message
            });
        }

        return res.status(200).json({
            status:"success",
            message:"Block added successfully",
        });
    } catch (error) {
        return res.status(500).json({
            status:"error",
            message:"Failed to add block",
            error:error.message
        });
    }
}
