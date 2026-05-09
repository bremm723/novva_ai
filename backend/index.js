import express from 'express';
   import cors from 'cors';
   import dotenv from 'dotenv';
   import { GoogleGenerativeAI } from '@google/generative-ai';

   dotenv.config();

   const app = express();
   app.use(cors());
   app.use(express.json());

   // Inisialisasi Gemini API
   const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

   app.post('/api/chat', async (req, res) => {
       try {
           const { message } = req.body;
           
           // Kita pakai model gemini-1.5-flash untuk respon cepat
           const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
           
           // Memberikan persona (System Prompt) agar AI tahu dia adalah Novva
           const prompt = `Kamu adalah Novva, sebuah AI Agent cerdas, elegan, dan sangat ramah. 
           Jawablah pertanyaan berikut dengan singkat, jelas, dan modern: ${message}`;

           const result = await model.generateContent(prompt);
           const response = await result.response;
           const text = response.text();

           res.json({ reply: text });
       } catch (error) {
           console.error("Error dari Gemini:", error);
           res.status(500).json({ error: "Maaf, Novva sedang mengalami gangguan sistem." });
       }
   });

   const PORT = process.env.PORT || 5000;
   app.listen(PORT, () => console.log(`🚀 Backend Novva jalan di port ${PORT}`));
