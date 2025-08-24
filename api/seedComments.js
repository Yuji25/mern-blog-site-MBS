import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Comment from './models/comment.model.js';
import Post from './models/post.model.js';

dotenv.config();

const seedComments = async () => {
  try {
    await mongoose.connect(process.env.MONGO);


    const post = await Post.findOne({ slug: 'my-Second-test-blog' });
    if (!post) {
      console.error('Post not found. Please seed the post first.');
      process.exit(1);
    }

    const dummyComments = [
      {
        content: "This is the first dummy comment!",
        postId: post._id,
        userId: "dummyUser1",
      },
      {
        content: "This is the second dummy comment, ready for replies.",
        postId: post._id,
        userId: "dummyUser2",
      },
    ];

    await Comment.insertMany(dummyComments);
    console.log("Dummy comments inserted !");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedComments();