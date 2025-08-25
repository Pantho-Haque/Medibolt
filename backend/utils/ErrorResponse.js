export const ResposeNotSuccessError = (res, response,code=null) => {
  console.log("ResposeNotSuccessError : ", response);
  let statuscode = code || response.status;
  switch (statuscode) {
    case 422:
      return UnprocessableEntityError(res, response);
    case 409:
      return ConflictError(res, response);
    case 401:
      return UnauthorizedError(res, response);
    case 400:
      return BadRequestError(res, response);
    default:
      return res.status(statuscode || 500).json({
        status: "error",
        message:
          response.data?.message || response.message || "Internal server error",
      });
  }
};

export const InternalServerError = (res, error = null) => {
  if (error) console.log("InternalServerError : ", error);
  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
};

export const UnprocessableEntityError = (res, error = null) => {
  if (error) console.log("unprocessableEntityError : ", error);
  return res.status(422).json({
    status: "error",
    message: error.message ?? "Unprocessable entity",
  });
};

export const ConflictError = (res, error = null) => {
  if (error) console.log("conflictError : ", error);
  return res.status(409).json({
    status: "error",
    message: "Already exists",
  });
};

export const UnauthorizedError = (res, error = null) => {
  if (error) console.log("unauthorizedError : ", error);
  return res.status(401).json({
    status: "error",
    message: "Unauthorized",
  });
};


export const BadRequestError = (res, error = null) => {
  if (error) console.log("badRequestError : ", error);
  return res.status(400).json({
    status: "error",
    message: "Bad request",
  });
};