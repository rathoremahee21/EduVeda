const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        classLevel: {
            type: Number,
            enum: [6, 7, 8, 9, 10, 11, 12],
            required: true
        },

        inputType: {
            type: String,
            enum: ["text", "image"],
            required: true
        },
        imagePath: {
         type: String,
         default: ""
        },

        questionText: {
            type: String,
            trim: true,
            required: function () {
                return this.inputType === "text";
            }
        },

        extractedText: {
            type: String,
            default: ""
        },

        confirmedText: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: [
                "submitted",
                "ocr_pending",
                "review_required",
                "confirmed",
                "solving",
                "solved",
                "failed"
            ],
            default: "submitted"
        },

        solution: {
            type: mongoose.Schema.Types.Mixed,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Question = mongoose.model("Question", questionSchema);

module.exports = Question;