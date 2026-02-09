import jsPDF from "jspdf";

export function gerarPDFRecibo(recibo) {
  const doc = new jsPDF();

  // Cabeçalho com logo/título
  doc.setFillColor(31, 41, 55); // Cor principal
  doc.rect(0, 0, 210, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont(undefined, "bold");
  doc.text("RECIBO DE PAGAMENTO", 20, 25);

  // Número do recibo
  doc.setTextColor(16, 185, 129);
  doc.setFontSize(10);
  doc.text(`#${recibo.id || "0000"}`, 180, 25, { align: "right" });

  // Informações principais
  doc.setTextColor(55, 65, 81);
  doc.setFontSize(11);
  doc.setFont(undefined, "normal");

  let yPos = 55;
  const spacing = 8;

  // Seção Cliente
  doc.setFont(undefined, "bold");
  doc.text("CLIENTE", 20, yPos);
  yPos += spacing;
  doc.setFont(undefined, "normal");
  doc.setFontSize(10);
  doc.text(`${recibo.clienteNome || "N/A"}`, 20, yPos);
  yPos += spacing + 2;

  // Seção Pagamento
  doc.setFont(undefined, "bold");
  doc.setFontSize(11);
  doc.text("PAGAMENTO", 20, yPos);
  yPos += spacing;

  doc.setFont(undefined, "normal");
  doc.setFontSize(10);

  // Valor com destaque
  doc.setTextColor(16, 185, 129);
  doc.setFont(undefined, "bold");
  doc.setFontSize(12);
  doc.text(
    `R$ ${parseFloat(recibo.valor || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    20,
    yPos
  );
  yPos += spacing + 2;

  doc.setTextColor(55, 65, 81);
  doc.setFont(undefined, "normal");
  doc.setFontSize(10);

  // Data de pagamento
  const dataFormatada = new Date(recibo.dataPagamento).toLocaleDateString(
    "pt-BR"
  );
  doc.text(`Data: ${dataFormatada}`, 20, yPos);
  yPos += spacing;

  // Parcela
  doc.text(`Parcela: ${recibo.parcelaNumero || "1"}/N`, 20, yPos);
  yPos += spacing;

  // Descrição
  if (recibo.descricao) {
    doc.text(`Descrição: ${recibo.descricao}`, 20, yPos);
    yPos += spacing;
  }

  // Linha separadora
  yPos += 5;
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.5);
  doc.line(20, yPos, 190, yPos);
  yPos += 8;

  // Declaração
  doc.setTextColor(55, 65, 81);
  doc.setFontSize(9);
  doc.setFont(undefined, "italic");
  const textoDeclaracao =
    "Declaro que recebi o valor acima referente aos honorários profissionais prestados.";
  doc.text(textoDeclaracao, 20, yPos, { maxWidth: 170 });

  yPos = 230;

  // Assinatura
  doc.setTextColor(55, 65, 81);
  doc.setFont(undefined, "normal");
  doc.setFontSize(10);
  doc.line(20, yPos, 80, yPos);
  doc.text("Assinatura", 25, yPos + 5);

  doc.line(130, yPos, 190, yPos);
  doc.text("Data", 155, yPos + 5);

  // Rodapé
  doc.setTextColor(150, 150, 150);
  doc.setFontSize(8);
  doc.text(
    "Este é um documento eletrônico válido. Gerado automaticamente pelo sistema NPS Advocacia.",
    20,
    280,
    { maxWidth: 170 }
  );

  // Salvar o PDF
  const nomeArquivo = `recibo-${recibo.clienteNome?.replace(/\s+/g, "-") || "cliente"}-${new Date().getTime()}.pdf`;
  doc.save(nomeArquivo);
}
