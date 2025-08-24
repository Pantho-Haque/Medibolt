export async function GetAllBlocks(req,res){
    return res.json(req.blockchain);
}