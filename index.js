import bodyParser from 'body-parser';
import express from 'express';
import methodOverride from 'method-override';

const app = express();
const port = 3000;

function BlogPost(title, content){
    this.id = Date.now();
    this.title = title;
    this.content = content;
}

var blogPosts = [];

// var post = new BlogPost("First Post", "This is the content of the first post.");
// blogPosts.push(post);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.get('/', (req, res) => {
    res.render('index.ejs', { blogPosts: blogPosts });
});

app.post('/submit', (req, res) => {
    const { title, content } = req.body;

    var newPost = new BlogPost(title, content);
    blogPosts.push(newPost);
    res.redirect('/');
});

app.get('/edit/:id', (req, res) => {
    const postId = Number(req.params.id);
    const post = blogPosts.find(p => p.id === postId);

    if (post) {
        res.render('edit.ejs', { post });
    } else {
        res.status(404).send('Post not found');
    }
});


app.post('/edit/:id', (req, res) => {
    const postId = Number(req.params.id);
    const post = blogPosts.find(p => p.id === postId);
    if (post) {
        const {title, content} = req.body;
        post.title = title;
        post.content = content;
        res.redirect('/');
    } else {
        res.status(404).send('Post not found');
    }   

});

app.delete('/delete/:id', (req, res) => {
    const postID = Number(req.params.id);
    const initialLength = blogPosts.length;

    console.log(postID, initialLength);

    blogPosts = blogPosts.filter(p => p.id !== postID);

    if (blogPosts.length === initialLength){
        return res.status(404).send('post not found');
    }

    res.redirect('/');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});