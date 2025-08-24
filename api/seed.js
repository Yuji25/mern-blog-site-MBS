import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from './models/post.model.js';

dotenv.config();

mongoose
    .connect(process.env.MONGO)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('DB connection error:', err));

async function seed() {
    try {
        const post = new Post({
            userId: '123457', // dummy user ID
            title: 'My Second Test Blog',
            slug: 'my-Second-test-blog',
            content: `
        This is a test blog post to check features like back-to-top button. 
        
        In today's digital age, blogs have become more than just personal diaries. They are powerful tools for sharing knowledge, building communities, and even running businesses. A blog can cover anything — from personal experiences, to technology tutorials, to detailed academic discussions. The flexibility of this medium makes it one of the most important aspects of modern web publishing.

But why does blogging matter so much? First, it gives a voice to individuals. Second, it allows creators to build an audience who trusts their expertise. Third, it creates an archive of knowledge that can outlive short-lived social media posts. The simplicity of writing and publishing has lowered the barrier for entry, allowing millions of people to contribute to the digital knowledge economy.

---

### The Growth of Blogging
Blogging started in the late 1990s with simple text-based entries. Over time, it has evolved into rich, multimedia-based platforms with integrated comment systems, videos, and interactive components. Today, blogging is not just a hobby — it's a career path. Thousands of people make their living through blogging by monetizing their content through ads, sponsorships, and premium memberships.

---

### Blogging and Technology
The rise of full-stack technologies like MERN (MongoDB, Express, React, Node.js) has made building blogs easier than ever. With React handling the frontend and Node/Express handling the backend, developers can create scalable and dynamic blogging platforms in days rather than weeks. Features like authentication, content management, and commenting systems are now standard and expected.

Yet, the biggest challenge is not the technology itself, but the content. A great blog thrives on authenticity and regular publishing. Readers connect with creators who consistently provide value, whether in the form of tutorials, thought leadership, or even entertaining stories.

---

### Why People Quit Blogging
Despite the simplicity of tools, many bloggers abandon their blogs after a few months. Why? Because writing regularly is hard. Coming up with topics, maintaining quality, and balancing time between research and writing is not easy. This is why successful bloggers recommend creating an editorial calendar and sticking to a realistic posting schedule.

---

### The Future of Blogging
Looking forward, blogging will not disappear even with the rise of AI-generated content. In fact, authentic human-driven stories will become even more valuable. Blogs that combine factual accuracy with personal voice will stand out from generic machine-written material. The demand for trustworthy, niche-specific voices is only going to grow.

---

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec fringilla sollicitudin magna, ac varius sapien accumsan id. Sed viverra, justo eu cursus suscipit, nisi ligula viverra justo, in pretium mauris eros nec urna. Morbi vitae libero ac lorem tincidunt vestibulum. Cras vel arcu in eros euismod tempor at ut erat. Integer nec venenatis lorem, eget posuere nulla. Suspendisse potenti. Etiam nec ligula vel magna fringilla blandit. Suspendisse id risus sed elit volutpat porttitor. Proin congue leo id dolor egestas dapibus.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vel risus eu est volutpat fermentum. Vestibulum quis nisl id odio tempor fringilla. Integer bibendum, neque at ultrices tincidunt, lacus metus luctus neque, vitae sodales purus lorem nec sapien. In aliquet augue non leo mattis, vel ultrices est volutpat. Donec malesuada eget sem nec commodo. Sed lacinia turpis ac suscipit eleifend. Phasellus ac laoreet massa. Sed sed fermentum dolor, sit amet efficitur mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.

[repeat lorem ipsum 3-4 more times for extra length if needed]



        `,
            category: 'Test',
            image: 'https://www.hostinger.com/tutorials/wp-content/uploads/sites/2/2021/09/how-to-write-a-blog-post.png',
        });

        await post.save();
        console.log('Post created successfully!');
        mongoose.disconnect();
    } catch (err) {
        console.log('Error creating post:', err);
    }
}

seed();
