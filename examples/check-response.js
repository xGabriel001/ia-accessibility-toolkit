import { reviewText } from "../src/index.js";

const aiResponse = "A good interface helps everyone. [Click here](https://example.com/docs) to learn more.";
console.log(JSON.stringify(reviewText(aiResponse), null, 2));
