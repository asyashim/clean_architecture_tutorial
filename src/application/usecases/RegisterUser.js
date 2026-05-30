import bcrypt from "bcryptjs";

class RegisterUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(email, password) {
    const existingUser =
      await this.userRepository.findByEmail(
        email
      );

    if (existingUser) {
      throw new Error(
        "User already exists"
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user =
      await this.userRepository.create({
        email,
        password: hashedPassword,
      });

    return user;
  }
}

export default RegisterUser;