const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const { GridFSBucket } = require("mongodb");
const jwt = require("jsonwebtoken");

const Design = require("./models/Design");
const Testimonial = require("./models/Testimonial");
dotenv.config();

const app = express();


// ============================================
// MIDDLEWARE
// ============================================

app.use(
    cors({
        origin: process.env.FRONTEND_URL
    })
);

app.use(express.json());

const PORT = process.env.PORT || 5000;

// ============================================
// ADMIN AUTHENTICATION MIDDLEWARE
// ============================================

function verifyAdminToken(req, res, next) {

    try {

        const authHeader = req.headers.authorization;


        // Check Authorization header
        if (!authHeader) {

            return res.status(401).json({
                message: "Admin authentication required"
            });

        }


        // Expected format:
        // Bearer <token>

        const token =
            authHeader.split(" ")[1];


        if (!token) {

            return res.status(401).json({
                message: "Invalid authorization format"
            });

        }


        // Verify JWT
        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        // Make sure this is an admin token
        if (decoded.role !== "admin") {

            return res.status(403).json({
                message: "Admin access required"
            });

        }


        // Authentication successful
        req.admin = decoded;

        next();

    }


    catch (error) {

        console.error(
            "Admin authentication error:",
            error.message
        );


        return res.status(401).json({
            message: "Invalid or expired admin token"
        });

    }

}

// ============================================
// MONGODB CONNECTION
// ============================================

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("MongoDB connection failed:");
        console.error(error);
    });


// ============================================
// TEST ROUTE
// ============================================

app.get("/", (req, res) => {

    res.send("Design Portfolio Backend is Running");

});


// ============================================
// HELPER:
// DELETE DESIGN FROM GRIDFS + METADATA
// ============================================

async function deleteDesign(design) {

    // Delete GridFS image only if this design has one

    if (design.fileId) {

        const bucket = new GridFSBucket(
            mongoose.connection.db,
            {
                bucketName: "designs"
            }
        );

        await bucket.delete(design.fileId);

        console.log(
            "GridFS file deleted:",
            design.fileId.toString()
        );

    }


    // Always delete metadata

    await Design.findByIdAndDelete(
        design._id
    );

    console.log(
        "Design metadata deleted:",
        design._id.toString()
    );
}


// ============================================
// POST /api/designs
// ADD DESIGN (stores only a LINK, not the image)
// ============================================

const MAX_DESIGNS = 100;

function isHttpUrl(value) {
    try {
        const u = new URL(value);
        return u.protocol === "http:" || u.protocol === "https:";
    } catch {
        return false;
    }
}

app.post(
    "/api/designs",
    verifyAdminToken,
    async (req, res) => {

        try {

            const { title, category, imageUrl, posterUrl, figmaUrl } = req.body;

            if (!title || !title.trim()) {
                return res.status(400).json({ message: "Title is required" });
            }

            if (!["uiux", "posters", "product", "system"].includes(category)) {
                return res.status(400).json({ message: "Invalid category" });
            }

            if (!imageUrl || !isHttpUrl(imageUrl.trim())) {
                return res.status(400).json({
                    message: "A valid image link (https://...) is required"
                });
            }

            const needsPoster = category !== "uiux";

            if (
                needsPoster &&
                posterUrl &&
                posterUrl.trim() &&
                !isHttpUrl(posterUrl.trim())
            ) {
                return res.status(400).json({
                    message: "Poster image link must be a valid https:// URL"
                });
            }

            if (category === "uiux") {
                if (!figmaUrl || !isHttpUrl(figmaUrl.trim())) {
                    return res.status(400).json({
                        message: "A valid Figma URL is required for UI/UX designs"
                    });
                }
            }

            const count = await Design.countDocuments();

            if (count >= MAX_DESIGNS) {
                return res.status(400).json({
                    message: `Limit of ${MAX_DESIGNS} designs reached. Delete one first.`
                });
            }

            const design = await Design.create({
                title: title.trim(),
                source: category === "uiux" ? "figma" : "local",
                category,
                imageUrl: imageUrl.trim(),
                posterUrl: needsPoster && posterUrl ? posterUrl.trim() : "",
                figmaUrl: category === "uiux" ? figmaUrl.trim() : "",
                uploadDate: new Date()
            });

            res.status(201).json({
                message: "Design added successfully",
                design: {
                    id: design._id,
                    title: design.title,
                    source: design.source,
                    category: design.category,
                    figmaUrl: design.figmaUrl,
                    uploadDate: design.uploadDate,
                    imageUrl: design.imageUrl,
                    posterUrl: design.posterUrl
                }
            });

        } catch (error) {

            console.error("Add design error:", error);

            res.status(500).json({
                message: "Failed to add design",
                error: error.message
            });

        }
    }
);


// ============================================
// GET /api/designs
// GET ALL DESIGNS
// ============================================

app.get(
    "/api/designs",
    async (req, res) => {

        try {

            const designs =
                await Design.find()
                    .sort({
                        uploadDate: -1
                    });


            const result =
                designs.map((design) => {

                    return {

                        id: design._id,

                        title: design.title,

                        source: design.source,
                        category: design.category,
                        figmaUrl: design.figmaUrl,
                        posterUrl: design.posterUrl || "",


                        uploadDate:
                            design.uploadDate,

                        imageUrl:
                            design.imageUrl ||
                            (design.fileId
                                ? `/api/designs/${design._id}/image`
                                : ""),

                    };

                });


            res.json(result);

        }

        catch (error) {

            console.error(
                "Error fetching designs:",
                error
            );


            res.status(500).json({

                message:
                    "Failed to fetch designs"

            });

        }

    }
);

// ============================================
// POST /api/testimonials
// SUBMIT TESTIMONIAL
// ============================================

app.post(
    "/api/testimonials",
    async (req, res) => {

        try {

            const {
                name,
                designation,
                message
            } = req.body;


            // --------------------------------
            // 1. Validate required fields
            // --------------------------------

            if (
                !name ||
                !name.trim() ||
                !message ||
                !message.trim()
            ) {

                return res.status(400).json({
                    message:
                        "Name and message are required"
                });

            }


            // --------------------------------
            // 2. Create testimonial
            // --------------------------------

            const featuredCount =
    await Testimonial.countDocuments({
        featured: true
    });

if (featuredCount >= 6) {

    const oldestFeatured =
        await Testimonial.findOne({
            featured: true
        }).sort({
            createdAt: 1
        });

    if (oldestFeatured) {

        oldestFeatured.featured = false;

        await oldestFeatured.save();

    }
}

const testimonial =
    await Testimonial.create({

        name: name.trim(),

        designation:
            designation
                ? designation.trim()
                : "",

        message:
            message.trim(),

        featured: true

    });


            // --------------------------------
            // 3. Send response
            // --------------------------------

            res.status(201).json({

                message:
                    "Testimonial submitted successfully",

                testimonial


            });

        }


        catch (error) {

            console.error(
                "Testimonial submission error:",
                error
            );


            res.status(500).json({

                message:
                    "Failed to submit testimonial"

            });

        }

    }
);

// ============================================
// GET /api/testimonials
// GET FEATURED TESTIMONIALS
// ============================================

app.get(
    "/api/testimonials",
    async (req, res) => {

        try {

            const testimonials =
                await Testimonial.find({
                    featured: true
                })
                .sort({
                    createdAt: -1
                })
                .limit(6);


            res.json(testimonials);

        }


        catch (error) {

            console.error(
                "Error fetching testimonials:",
                error
            );


            res.status(500).json({

                message:
                    "Failed to fetch testimonials"

            });

        }

    }
);

app.get(
    "/api/testimonials/admin",
    verifyAdminToken,
    async (req, res) => {
        try {
            const testimonials =
                await Testimonial.find()
                    .sort({ createdAt: -1 });

            res.json(testimonials);
        } catch (error) {
            console.error(
                "Error fetching admin testimonials:",
                error
            );

            res.status(500).json({
                message:
                    "Failed to fetch testimonials"
            });
        }
    }
);

// ============================================
// DELETE /api/testimonials/:id
// ADMIN ONLY
// ============================================

app.delete(
    "/api/testimonials/:id",
    verifyAdminToken,
    async (req, res) => {

        try {

            const { id } = req.params;


            // --------------------------------
            // 1. Validate testimonial ID
            // --------------------------------

            if (!mongoose.isValidObjectId(id)) {

                return res.status(400).json({
                    message: "Invalid testimonial ID"
                });

            }


            // --------------------------------
            // 2. Find testimonial
            // --------------------------------

            const testimonial =
                await Testimonial.findById(id);


            if (!testimonial) {

                return res.status(404).json({
                    message: "Testimonial not found"
                });

            }


            // --------------------------------
            // 3. Delete testimonial
            // --------------------------------

            await Testimonial.findByIdAndDelete(id);


            res.json({
                message: "Testimonial deleted successfully"
            });

        }


        catch (error) {

            console.error(
                "Error deleting testimonial:",
                error
            );


            res.status(500).json({
                message: "Failed to delete testimonial"
            });

        }

    }
);

// ============================================
// PATCH /api/testimonials/:id/featured
// ADMIN ONLY
// FEATURE / UNFEATURE TESTIMONIAL
// ============================================

app.patch(
    "/api/testimonials/:id/featured",
    verifyAdminToken,
    async (req, res) => {

        try {

            const { id } = req.params;


            // --------------------------------
            // 1. Validate testimonial ID
            // --------------------------------

            if (!mongoose.isValidObjectId(id)) {

                return res.status(400).json({
                    message: "Invalid testimonial ID"
                });

            }


            // --------------------------------
            // 2. Find testimonial
            // --------------------------------

            const testimonial =
                await Testimonial.findById(id);


            if (!testimonial) {

                return res.status(404).json({
                    message: "Testimonial not found"
                });

            }


            // --------------------------------
            // 3. If currently unfeatured,
            //    check the 6-review limit
            // --------------------------------

            if (!testimonial.featured) {

                const featuredCount =
                    await Testimonial.countDocuments({
                        featured: true
                    });


                if (featuredCount >= 6) {

                    return res.status(400).json({
                        message:
                            "Maximum 6 testimonials can be featured"
                    });

                }

            }


            // --------------------------------
            // 4. Toggle featured status
            // --------------------------------

            testimonial.featured =
                !testimonial.featured;


            await testimonial.save();


            // --------------------------------
            // 5. Send response
            // --------------------------------

            res.json({

                message:
                    testimonial.featured
                        ? "Testimonial featured successfully"
                        : "Testimonial removed from featured",

                testimonial

            });

        }


        catch (error) {

            console.error(
                "Error updating testimonial:",
                error
            );


            res.status(500).json({

                message:
                    "Failed to update testimonial"

            });

        }

    }
);

// ============================================
// POST /api/admin/login
// ADMIN LOGIN
// ============================================

app.post(
    "/api/admin/login",
    async (req, res) => {

        try {

            const { password } = req.body;


            // --------------------------------
            // 1. Check password was provided
            // --------------------------------

            if (!password) {

                return res.status(400).json({
                    message: "Password is required"
                });

            }


            // --------------------------------
            // 2. Verify admin password
            // --------------------------------

            if (
                password !== process.env.ADMIN_PASSWORD
            ) {

                return res.status(401).json({
                    message: "Invalid admin password"
                });

            }


            // --------------------------------
            // 3. Login successful
            // --------------------------------

            // --------------------------------
// 3. Create JWT token
// --------------------------------

const token = jwt.sign(
    {
        role: "admin"
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "2h"
    }
);


// --------------------------------
// 4. Login successful
// --------------------------------

res.json({
    message: "Admin login successful",
    success: true,
    token: token
});

        }


        catch (error) {

            console.error(
                "Admin login error:",
                error
            );

            res.status(500).json({
                message: "Admin login failed"
            });

        }

    }
);

// ============================================
// GET /api/designs/:id/image
// STREAM IMAGE FROM GRIDFS
// ============================================

app.get(
    "/api/designs/:id/image",
    async (req, res) => {
        try {
            const { id } = req.params;

            if (!mongoose.isValidObjectId(id)) {
                return res.status(400).json({
                    message: "Invalid design ID"
                });
            }

            const design = await Design.findById(id);

            if (!design) {
                return res.status(404).json({
                    message: "Design not found"
                });
            }

            if (!design.fileId) {
    return res.status(404).json({
        message:
            "This design does not have an image"
    });
}

            const bucket = new GridFSBucket(
                mongoose.connection.db,
                {
                    bucketName: "designs"
                }
            );

            const file = await bucket
                .find({
                    _id: design.fileId
                })
                .next();

            if (!file) {
                return res.status(404).json({
                    message: "Image file not found"
                });
            }

            // Get content type
            let contentType = "image/jpeg";

            if (
                file.metadata &&
                file.metadata.contentType
            ) {
                contentType = file.metadata.contentType;
            } else {
                // Fallback based on filename
                const filename = file.filename.toLowerCase();

                if (filename.endsWith(".png")) {
                    contentType = "image/png";
                } else if (filename.endsWith(".jpg") ||
                           filename.endsWith(".jpeg")) {
                    contentType = "image/jpeg";
                } else if (filename.endsWith(".webp")) {
                    contentType = "image/webp";
                } else if (filename.endsWith(".gif")) {
                    contentType = "image/gif";
                }
            }

            // Tell browser to display image instead of downloading
            res.set(
                "Content-Type",
                contentType
            );

            res.set(
                "Content-Disposition",
                "inline"
            );

            const downloadStream =
                bucket.openDownloadStream(
                    design.fileId
                );

            downloadStream.on(
                "error",
                (error) => {
                    console.error(
                        "GridFS image error:",
                        error
                    );

                    if (!res.headersSent) {
                        res.status(404).json({
                            message:
                                "Image file not found"
                        });
                    }
                }
            );

            downloadStream.pipe(res);

        } catch (error) {
            console.error(
                "Error retrieving image:",
                error
            );

            res.status(500).json({
                message:
                    "Failed to retrieve image"
            });
        }
    }
);

// ============================================
// DELETE /api/designs/:id
// MANUAL DELETE
// ============================================

app.delete(
    "/api/designs/:id",
    verifyAdminToken,
    async (req, res) => {

        try {

            const { id } = req.params;


            // --------------------------------
            // Validate ObjectId
            // --------------------------------

            if (!mongoose.isValidObjectId(id)) {

                return res.status(400).json({

                    message:
                        "Invalid design ID"

                });

            }


            // --------------------------------
            // Find design
            // --------------------------------

            const design =
                await Design.findById(id);


            if (!design) {

                return res.status(404).json({

                    message:
                        "Design not found"

                });

            }


            // --------------------------------
            // Delete image + metadata
            // --------------------------------

            await deleteDesign(design);


            res.json({

                message:
                    "Design deleted successfully"

            });

        }

        catch (error) {

            console.error(
                "Error deleting design:",
                error
            );


            res.status(500).json({

                message:
                    "Failed to delete design",

                error:
                    error.message

            });

        }

    }
);


// ============================================
// START SERVER
// ============================================

app.listen(
    PORT,
    () => {

        console.log(
            `Server running on http://localhost:${PORT}`
        );

    }
);
