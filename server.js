const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Load posts
const getPosts = () => {
    const data = fs.readFileSync(path.join(__dirname, 'posts.json'), 'utf8');
    return JSON.parse(data);
};

// Routes
app.get('/', (req, res) => {
    const posts = getPosts();
    res.render('index', { posts });
});

app.get('/post/:id', (req, res) => {
    const posts = getPosts();
    const post = posts.find(p => p.id === parseInt(req.params.id));
    
    if (!post) {
        return res.status(404).send('Yazı tapılmadı');
    }
    
    res.render('post', { post });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} ünvanında işləyir`);
});
