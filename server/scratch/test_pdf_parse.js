const pdfParse = require('pdf-parse');
const fs = require('fs');

async function testPdf() {
    try {
        // Create a minimal PDF buffer or just a dummy one
        // Better: let's see if we can find any PDF in the repo to test with
        // If not, we'll just test if the function exists
        console.log('pdfParse is a:', typeof pdfParse);
        
        const dummyBuffer = Buffer.from('%PDF-1.4\n1 0 obj\n<< /Title (Test) >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF');
        try {
            const data = await pdfParse(dummyBuffer);
            console.log('Dummy PDF parse result:', data.text);
        } catch (e) {
            console.error('Dummy PDF parse error:', e.message);
        }
    } catch (err) {
        console.error('Error:', err.message);
    }
}

testPdf();
