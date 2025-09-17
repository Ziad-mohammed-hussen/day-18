const { fetchGETREQUEST } = require('../../utils/fetchServer');

const getAllUsers = async (req, res) => {
    try {
        const data = await fetchGETREQUEST('http://127.0.0.1:4000/users/all');
        return res.json({ users: data.users });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Error fetching users' });
    }
}

module.exports = { getAllUsers }