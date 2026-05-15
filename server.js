import express from 'express';
import logger from './middelwares/logger.js';
import checkAuth from './middelwares/checkAuth.js';
import checkUserRole from './middelwares/checkUserRole.js';

const app = express();
const PORT = 3001;
//ใส่ app.use เพื่อให้มันรับค่า json จะได้ add user ได้
app.use(express.json());
app.use(logger);

const users = [
  { name: "Alice", email: "alice@gmail.com", role: "user" },
  { name: "Bob", email: "bob@gmail.com", role: "admin" }
];

app.get('/', (req, res) => {
    res.send('lab13')
});

app.get('/users', (req, res)=>{
    res.json(users);
});


//ใช้ .filter แทน find เพราะมันจะได้หาครบทุกตัว 
//find มันชอบหยุดที่ตัวแรก
app.get('/users/name/:name', (req, res) => {
    const name = req.params.name;
    const user = users.filter((user) => (user.name.toLocaleLowerCase() === name.toLocaleLowerCase()));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({status: 'fail', message: " name not found"})
    }
});

app.get('/me', (req,res) => {
    const role = req.headers['x-user-role'];
    if (role) {
        res.json({role});
    } else {
        res.json({role: 'guest'})
    }
})

app.get('/admin', checkAuth , checkUserRole ,(req, res) => {
    res.send('Admin Area');
})


app.get('/users/email/:email', (req,res) => {
    const email = req.params.email;
    const user = users.filter((user)=> (user.email.toLocaleLowerCase() === email.toLocaleLowerCase()));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({status: 'fail', message: " email not found"})
    }
})

app.post('/users', (req, res)=>{
    const { name, email, role } = req.body;
    const newUser = { name, email, role};

    users.push(newUser);

    res.status(201).json({
        message: "User added",
        user: newUser
    });
});

app.delete('/users/email/:email', checkAuth, (req, res) => {
    const email = req.params.email
    const index = users.findIndex((user) => user.email.toLocaleLowerCase() === email.toLocaleLowerCase());

    users.splice(index,1);

    res.json({
        message: " user deleted",
        userDelete: email
    })
})

app.listen(PORT, ()=> {
    console.log(`Server is running at http://localhost:${PORT}`);
});