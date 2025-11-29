import { GoogleGenerativeAI } from "@google/genai";

const genAI = new GoogleGenerativeAI("AIzaSyBUh5Ki7m6zvqnDV8rpA0Am-vHij52dNPE");

const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });

const result = await model.generateContent("Bonjour, Gemini !");
console.log(result.response.text());
