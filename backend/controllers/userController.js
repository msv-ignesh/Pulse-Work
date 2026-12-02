const User = require("../models/user");

exports.createUser = async (req, res) => {
  try {
    const { email, name, password, role } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const createUser = await User.create({
      email: email,
      name: name,
      password: password,
      role,
    });
    return res.status(200).json({
      success: true,
      message: "User created successfully",
      data: createUser,
    });
  } catch (err) {
    console.error("Failed to create user:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({});
        if(users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No users found",
           
            })
        }
        return res.status(200).json({
            success: true,
            data: users,
        })
    }
    catch(err) {
        console.error("Failed to fetch users:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

exports.blockUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        if(user.status === false) {
            return res.status(400).json({
                success: false,
                message: "User is already blocked",
            });
        }
        user.status = false;
        await user.save();
        return res.status(200).json({
            success: true,
            message: "User blocked successfully",
        });
    } catch (err) {
        console.error("Failed to block user:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (err) {
        console.error("Failed to delete user:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
