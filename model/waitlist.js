const  mongoose = require ("mongoose");

const waitlistSchema = new mongoose.Schema(
    {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        email: { type: String, required: true, unique: true },
    },
    { timestamps: true }
);

mongoose.model("Waitlist", waitlistSchema);

module.exports = mongoose.model("Waitlist");
