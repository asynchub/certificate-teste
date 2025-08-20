import { PDFDocument, rgb, StandardFonts } from "pdf-lib"; // Importa biblioteca 
import fs from "fs"; // fs e para trabalhar com arquivos com ele podemos criar um arquivo

async function gerarCertificado(nome) {
    // Cria documento
    const pdfDoc = await PDFDocument.create(); // Cria PDF
    const page = pdfDoc.addPage([800, 600]); // Adiciona página
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica); // Adiciona fonte

    // Texto de certificado
    page.drawText("Certificado de Conclusão", { // drawText ele adiciona o texto na página 
        x: 200, // Posição X
        y: 500, // Posição Y
        size: 30, // Tamanho do texto
        font, // Fonte
        color: rgb(0, 0.53, 0.71), // Cor do texto
    });

    page.drawText(`Concedemos a ${nome}`, {
        x: 200,
        y: 400,
        size: 20,
        font,
    });

    page.drawText("Por participar da aula de Programação.", {
        x: 200,
        y: 360,
        size: 15,
        font,
    });

    // Salva PDF
    const pdfBytes = await pdfDoc.save(); // está linha está salvando o PDF
    fs.writeFileSync(`${nome}_certificado.pdf`, pdfBytes); // writeFileSync ele é um método que Salva PDF em um arquivo
}

gerarCertificado("João da Silva");
