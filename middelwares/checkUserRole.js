export default function checkUserRole (req, res, next){
    const userRole = req.headers['x-user-role'];
    if (userRole === "admin") {
        next();
    } else {
        res.status(401).json({"error" : "Invalid role"});
    }
}