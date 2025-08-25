import { ResposeNotSuccessError } from "../utils/ErrorResponse.js";
import requestDriver from "./requestDriver.js";

export async function AddToBlockchain(payload,res) {
  try {
    const blockchainUpdate = await requestDriver({
      base: "blockchain",
      route: `/add-block`,
      method: "POST",
      data: payload,
    });

    if (!blockchainUpdate.success) {
      return ResposeNotSuccessError(res, blockchainUpdate);
    }
  } catch (error) {
    return ResposeNotSuccessError(res, error);
  }
}
