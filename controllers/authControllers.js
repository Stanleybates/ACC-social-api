const users = [];

//SIGN CONTROLLER
const signup = (req,res) => {
    const {
        username,
        email,
        password
    } = req.body;

    if(!username|| !email||!password){
        return res.status(400).json({
            message: 'Please provide valid username, email and password'
        });
    }
    const existingUser =username.find(user => user.email === email);
     if(existingUser){
        return res.status(409).json({
            message:'Email already registered'
        });
     }

    const newUser ={
        id:user.length +1,
        username,
        email,
        password
    };
    users.push(newUser);
    res.status(201).json({
        message:'Signup Successful',
        user:{id:newUser.id, username:newUser.username, email: newUser.email}
    });
};