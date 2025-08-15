export function ValidateSignUpData(req, res, next) {
  try {
    isEmailValid(req.body.email);

    if (req.body.password != req.body.confirmPassword) {
      throw Error("the passwords aren't the same");
    }

    isPasswordValid(req.body.password);
  } catch (error) {
    return res.status(401).json({
      status: 401,
      message: error.message,
    });
  }

  next();
}



export function SignUp(req, res, next) {
  if (req.body.password != req.body.confirmPassword) {
    return next(new AppError("password aren't the same", 404));
  }

  User.signup(req.body.email, req.body.password)
    .then((user) => {
      const token = createToken(user._id);
      return res.json({
        status: "success",
        token,
        data: {
          email: user.email,
          id: user._id,
        },
      });
    })
    .catch((err) => {
      return res.status(401).json({
        status: "failed",
        message: err.message,
      });
    });
}



export function ValidateLogInData(req, res, next) {
  if (!req.body.email || !req.body.password) {
    return res.status(401).json({
      status: 401,
      message: "email or password is missing",
    });
  }

  next();
}
export function LogIn(req, res) {
  return res.status(200).json({
    status: "success",
    message: "Logged in successfully",
    data: {
      email: req.body.email,
      id: Math.ceil(Math.random() * 100),
    },
  });
}
