from PyPDF2 import PdfReader


def extract_pdf_text(file_path):
    """
    Reads a PDF file and returns all text inside it.
    """

    text = ""

    reader = PdfReader(file_path)

    for page in reader.pages:
        text += page.extract_text() + "\n"

    return text