const { usersData } = require('../models/users');

const getAllUsers = async (req, res) => {
    try {
        console.log('Get All Users Endpoint')
        const users = await usersData.find({});
        return res.status(200).json({ users });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllUsers }