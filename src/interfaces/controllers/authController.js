import UserRepository from "../../infrastructure/repositories/UserRepository.js";
import RegisterUser from "../../application/usecases/RegisterUser.js";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userRepository = new UserRepository();

    const registerUser = new RegisterUser(
      userRepository
    );

    const user = await registerUser.execute(
      email,
      password
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user:{
          id: user._id,
    email: user.email,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};