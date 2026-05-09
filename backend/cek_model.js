import dotenv from 'dotenv';
dotenv.config();

async function cek() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
        console.log("❌ API Key tidak ditemukan di file .env!");
        return;
    }
    
    console.log("🔍 Mengecek model ke server Google...");
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
        const data = await response.json();
        
        if (data.error) {
            console.log("🚨 ERROR DARI GOOGLE:", data.error.message);
            console.log("Status:", data.error.status);
        } else if (data.models) {
            console.log("✅ Model yang BERHASIL diakses oleh API Key kamu:");
            data.models
                .filter(m => m.supportedGenerationMethods.includes("generateContent"))
                .forEach(m => console.log("   👉", m.name.replace('models/', '')));
        }
    } catch (err) {
        console.log("Gagal menghubungi Google:", err);
    }
}

cek();
