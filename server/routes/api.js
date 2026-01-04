const express = require('express');
const router = express.Router();

const Project = require('../models/Project');
const axios = require('axios');
const cheerio = require('cheerio');
// Get all projects
router.get('/projects', async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a project (for seeding/admin)
router.post('/projects', async (req, res) => {
    const project = new Project({
        title: req.body.title,
        description: req.body.description,
        techStack: req.body.techStack,
        imageUrl: req.body.imageUrl,
        demoLink: req.body.demoLink,
        repoLink: req.body.repoLink,
        featured: req.body.featured
    });

    try {
        const newProject = await project.save();
        res.status(201).json(newProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// CodeChef Scraper Endpoint
router.get('/codechef/:handle', async (req, res) => {
    try {
        const { handle } = req.params;
        const url = `https://www.codechef.com/users/${handle}`;

        // Fetch HTML
        const { data } = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const $ = cheerio.load(data);

        // Extract Rating
        const rating = $('.rating-number').text().trim() || "N/A";

        // Extract Stars (Usually in a span with class 'rating-star')
        // Or calculate from rating if not found explicitly
        let stars = "N/A";
        // Attempt to find star element (structure varies, but usually .rating-star)
        // Alternative: Calculate from rating
        if (rating !== "N/A") {
            const r = parseInt(rating, 10);
            if (r < 1400) stars = "1 ★";
            else if (r < 1600) stars = "2 ★";
            else if (r < 1800) stars = "3 ★";
            else if (r < 2000) stars = "4 ★";
            else if (r < 2200) stars = "5 ★";
            else if (r < 2500) stars = "6 ★";
            else stars = "7 ★";
        }

        // Extract Max Rating
        const maxRatingText = $('.rating-header small').text().match(/\(Highest Rating (\d+)\)/);
        const maxRating = maxRatingText ? maxRatingText[1] : "N/A";

        // Extract Global Rank
        const globalRank = $('.rating-ranks ul li:first-child a strong').text().trim() || "N/A";

        // Extract Country Rank
        const countryRank = $('.rating-ranks ul li:last-child a strong').text().trim() || "N/A";

        // Extract Solved Count
        // CodeChef stores solved count in h3: "Total Problems Solved: 58"
        // Searching entire text or specific selector
        let solved = "N/A";
        // Strategy: iterate through h3 or look for text
        $('h3').each((i, el) => {
            const text = $(el).text();
            if (text.includes("Total Problems Solved")) {
                const match = text.match(/Total Problems Solved: (\d+)/);
                if (match) solved = match[1];
            }
        });

        // If simple selector fails (sometimes dynamic), use regex on full HTML as fallback
        if (solved === "N/A") {
            const match = data.match(/Total Problems Solved: (\d+)/);
            if (match) solved = match[1];
        }

        // Determine Division
        // Not explicitly shown in user profile always, but derived from rating
        let division = "Div 4"; // Default fallback
        if (rating !== "N/A") {
            const r = parseInt(rating, 10);
            if (r >= 2000) division = "Div 1";
            else if (r >= 1600) division = "Div 2";
            else if (r >= 1400) division = "Div 3";
            else division = "Div 4";
        }

        res.json({
            success: true,
            handle,
            rating,
            stars,
            maxRating,
            globalRank,
            countryRank,
            solved,
            division
        });

    } catch (error) {
        console.error("CodeChef scrape error:", error.message);
        res.status(500).json({ success: false, message: "Failed to fetch CodeChef data" });
    }
});

module.exports = router;
