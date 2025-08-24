import requestDriver from "../helpers/requestDriver.js";
import { Blockchain } from "../Services/blockchain.js";
import { Block } from "../Services/block.js";

export default async function BlockchainInitializer(req, res, next) {
    try {
        let blockchain = new Blockchain();

        const checkDatabaseForChain = await requestDriver({
            base: "database",
            route: "/read/blockchain",
            method: "GET"
        });

        if (checkDatabaseForChain.data.length > 0) {
            try {
                blockchain.replaceChain(checkDatabaseForChain.data);
            } catch (error) {
                return res.status(500).json({
                    status: "error",
                    message: "Failed to replace blockchain chain",
                    error: error.message
                });
            }
        } else if (blockchain.chain.length > 1) {
            try {
                for (const element of blockchain.chain) {
                    const response = await requestDriver({
                        base: "database",
                        route: "/write/blockchain",
                        method: "POST",
                        data: {
                            id: element.id,
                            timestamp: new Date(element.timestamp).toISOString(),
                            prev_hash: element.prev_hash,
                            current_hash: element.current_hash,
                            data: JSON.stringify(element.data),
                            nonce: element.nonce,
                            difficulty: element.difficulty,
                            mining_time: element.mining_time
                        }
                    });

                    if (!response.success) {
                        return res.status(500).json({
                            status: "error",
                            message: "Failed to write blockchain data",
                            error: response.message
                        });
                    }
                }
            } catch (error) {
                return res.status(500).json({
                    status: "error",
                    message: "Failed to sync blockchain to database",
                    error: error.message
                });
            }
        } else {
            try {
                let gen = Block.genesis();
                const response = await requestDriver({
                    base: "database",
                    route: "/write/blockchain",
                    method: "POST",
                    data: {
                        id: gen.id,
                        timestamp: new Date(gen.timestamp).toISOString(),
                        prev_hash: gen.prev_hash,
                        current_hash: gen.current_hash,
                        data: JSON.stringify(gen.data),
                        nonce: gen.nonce,
                        difficulty: gen.difficulty,
                        mining_time: gen.mining_time
                    }
                });

                if (!response.success) {
                    return res.status(500).json({
                        status: "error",
                        message: "Failed to write genesis block",
                        error: response.message
                    });
                }
            } catch (error) {
                return res.status(500).json({
                    status: "error",
                    message: "Failed to initialize genesis block",
                    error: error.message
                });
            }
        }

        req.blockchain = blockchain;
        next();
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Blockchain initialization failed",
            error: error.message
        });
    }
}