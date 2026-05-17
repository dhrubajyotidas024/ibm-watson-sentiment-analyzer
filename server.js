const express = require("express");
const axios = require("axios");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/analyze", async (req, res) => {

    const { url } = req.body;

    try {

        const response = await axios.post(

            process.env.IBM_URL,

            {
                url: url,

                features: {
                    sentiment: {},
                    emotion: {},

                    keywords: {
                        limit: 5
                    },

                    entities: {
                        limit: 5
                    }
                }
            },

            {
                auth: {
                    username: "apikey",
                    password: process.env.IBM_API_KEY
                },

                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        res.json(response.data);

    } catch (error) {

        console.log(error.response?.data || error.message);

        res.status(500).json({
            error: "Failed to analyze website"
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});