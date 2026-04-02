/**
 * Auth Controller (MOCK)
 * CRMS Backend - FREE OF MONGODB
 */

const { auth } = require('../middleware');

exports.login = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        
        let type = role === 'student' ? 'student' : 'user';
        
        // Mock authentication (accepts any credentials that match basic constraints)
        const payload = {
            id: username,
            type,
            role: role
        };

        const tokens = auth.generateTokens(payload);
        
        res.json({
            success: true,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            user: {
                id: username,
                name: username.toUpperCase(),
                role: role,
                ...(type === 'student' && { regno: username.toUpperCase(), firstLogin: false })
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Login failed' });
    }
};

exports.refreshToken = async (req, res) => {
    res.json({ success: true, accessToken: 'mockToken', refreshToken: 'mockToken' });
};

exports.logout = async (req, res) => {
    res.json({ success: true, message: 'Logged out' });
};

exports.changePassword = async (req, res) => {
    res.json({ success: true, message: 'Password changed successfully' });
};

exports.getMe = async (req, res) => {
    res.json({ success: true, user: req.user });
};
