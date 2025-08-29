import requestDriver from "../utils/requestDriver";

// Get all blocks from the blockchain service
export const getAllBlocks = async () => {
  try {
    const response = await requestDriver({
        base: 'blockchain',
        method: 'GET',
        route: '/all-blocks'
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching blockchain blocks:', error);
    throw error;
  }
};
