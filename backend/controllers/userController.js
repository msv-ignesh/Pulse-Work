const User = require("../models/user");
const bcrypt = require("bcrypt");
exports.createUser = async (req, res) => {
  try {
    const { email, name, password, status, role } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const createUser = await User.create({
      email: email,
      name: name,
      password: hashedPassword,
      status,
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
        const users = await User.find({ role: "user" });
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

// exports.updateUserStatus = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const user = await User.findById(id);
//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found",
//             });
//         }
        
//         const updateUser = await User.findByIdAndUpdate(
//           id,
//           { status: !user.status },
//           { new: true },
//         );
//         await user.save();
//         return res.status(200).json({
//             success: true,
//             message: "User status updated successfully",
//         });
//     } catch (err) {
//         console.error("Failed to update user status:", err);
//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//         });
//     }
// };

exports.updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Please provide userId",
      });
    }
    
    const checkUser = await User.findById(id);
    console.log(checkUser);

    if (!checkUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const updateUser = await User.findByIdAndUpdate(
      id,
      { status: !checkUser.status },
      { new: true },
    );
    return res.status(200).json({
      success: true,
      message: "User status updated successfully",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err,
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
