const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    techStack: {
        type: [String],
        default: []
    },
    imageUrl: {
        type: String,
        default: ''
    },
    demoLink: {
        type: String,
        default: ''
    },
    repoLink: {
        type: String,
        default: ''
    },
    featured: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('Project', ProjectSchema);
