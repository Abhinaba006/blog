const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'config', 'dev.env') });

const Users = require('./src/models/users');
const Tags = require('./src/models/tags');
const Blogs = require('./src/models/blogs');
const Comments = require('./src/models/comments');

// Test data
const testUsers = [
    { name: 'Alice Johnson', email: 'alice@test.com', password: 'Password123!' },
    { name: 'Bob Smith', email: 'bob@test.com', password: 'Password123!' },
    { name: 'Charlie Brown', email: 'charlie@test.com', password: 'Password123!' },
    { name: 'Diana Prince', email: 'diana@test.com', password: 'Password123!' },
    { name: 'Eve Wilson', email: 'eve@test.com', password: 'Password123!' }
];

const tagNames = [
    'JavaScript', 'Node.js', 'MongoDB', 'Express', 'REST API',
    'Web Development', 'Backend', 'Database', 'Testing', 'DevOps'
];

const blogTitles = [
    'Getting Started with Node.js',
    'MongoDB Best Practices',
    'Building REST APIs',
    'Express.js Deep Dive',
    'Full Stack Development Guide'
];

const commentTexts = [
    'Great post! Very informative.',
    'I learned a lot from this.',
    'Can you explain this more?',
    'Excellent example!',
    'Thanks for sharing!'
];

const seedDatabase = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URL, {
            useNewUrlParser: true,
            useCreateIndex: true,
            useUnifiedTopology: true,
            connectTimeoutMS: 30000,
            serverSelectionTimeoutMS: 30000,
            bufferTimeoutMS: 30000
        });
        console.log('✓ Connected to MongoDB\n');

        // Clear existing data
        console.log('🗑️  Clearing existing test data...');
        await Users.deleteMany({});
        await Tags.deleteMany({});
        await Blogs.deleteMany({});
        await Comments.deleteMany({});
        console.log('✓ Cleared existing data\n');

        // Create 5 users
        console.log('👥 Creating 5 users...');
        const users = [];
        for (const userData of testUsers) {
            const user = new Users(userData);
            await user.save();
            users.push(user);
            console.log(`  ✓ Created user: ${user.email}`);
        }
        console.log('✓ All users created\n');

        // Create 10 tags by users
        console.log('🏷️  Creating 10 tags...');
        const tags = [];
        for (let i = 0; i < tagNames.length; i++) {
            const tag = new Tags({
                name: tagNames[i],
                createdBy: users[i % users.length]._id.toString()
            });
            await tag.save();
            tags.push(tag);
            console.log(`  ✓ Created tag: ${tag.name} (by ${users[i % users.length].name})`);
        }
        console.log('✓ All tags created\n');

        // Login first user and get token
        console.log('🔑 Logging in user...');
        const loginUser = users[0];
        const token = await loginUser.generateAuthToken();
        console.log(`✓ User logged in: ${loginUser.email}`);
        console.log(`  Token: ${token.substring(0, 20)}...\n`);

        // Create 5 blogs with tags
        console.log('📝 Creating 5 blogs...');
        const blogs = [];
        for (let i = 0; i < blogTitles.length; i++) {
            const tagsForBlog = [
                tags[i % tags.length]._id,
                tags[(i + 1) % tags.length]._id
            ];

            const blog = new Blogs({
                title: blogTitles[i],
                text: `This is a detailed blog post about ${blogTitles[i]}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
                owner: users[i % users.length]._id,
                author: users[i % users.length].name,
                published: true,
                tagsIds: tagsForBlog
            });
            await blog.save();
            blogs.push(blog);
            console.log(`  ✓ Created blog: "${blog.title}" (by ${users[i % users.length].name})`);
        }
        console.log('✓ All blogs created\n');

        // Create comments on blogs
        console.log('💬 Creating comments on blogs...');
        let commentCount = 0;
        for (const blog of blogs) {
            for (let i = 0; i < 3; i++) {
                const commenter = users[(commentCount + i) % users.length];
                const comment = new Comments({
                    text: commentTexts[commentCount % commentTexts.length],
                    owner: commenter._id,
                    author: commenter.name,
                    postID: blog._id
                });
                await comment.save();
                commentCount++;
            }
            console.log(`  ✓ Added 3 comments to: "${blog.title}"`);
        }
        console.log('✓ All comments created\n');

        // Summary
        console.log('=' .repeat(50));
        console.log('✅ TEST DATA SEEDED SUCCESSFULLY!');
        console.log('=' .repeat(50));
        console.log('\n📊 Summary:');
        console.log(`  • Users created: ${users.length}`);
        console.log(`  • Tags created: ${tags.length}`);
        console.log(`  • Blogs created: ${blogs.length}`);
        console.log(`  • Comments created: ${commentCount}`);
        console.log(`\n🔐 Login credentials (use for testing):`);
        console.log(`  Email: ${loginUser.email}`);
        console.log(`  Password: ${testUsers[0].password}`);
        console.log(`\n📋 Test User Emails:`);
        users.forEach((user, idx) => {
            console.log(`  ${idx + 1}. ${user.email}`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        console.error(error);
        process.exit(1);
    }
};

seedDatabase();
